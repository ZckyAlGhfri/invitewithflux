'use server';

import {
  supabase,
  supabaseAdmin,
  getBuiltInDemoGuestbook,
  getBuiltInDemoInvitation,
  getBuiltInMasterDemo,
  DEMO_QRIS_DATA_URI,
} from '@/lib/supabase';
import { revalidatePath, revalidateTag } from 'next/cache';
import { cookies, headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { deleteCloudinaryUrls } from '@/lib/cloudinary';
import {
  getTierConfig,
  canUseTheme,
  canUseColor,
  getDefaultColorForTheme,
  getDefaultColorForTier,
  computeExpiryDate,
  isDateExpired,
  THEME_CATALOG,
  GREETING_PRESETS,
} from '@/lib/tierConfig';
import {
  createAdminToken,
  verifyAdminToken,
  hashPassword,
  verifyPassword,
  needsPasswordRehash,
} from '@/lib/auth';

const dbClient = supabaseAdmin || supabase;

async function getAdminSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get('flux_admin_session')?.value;
  return verifyAdminToken(token);
}

async function requireAdmin() {
  const session = await getAdminSession();
  if (!session) {
    throw new Error('Akses ditolak: Silakan login sebagai admin terlebih dahulu.');
  }
  return session;
}

async function requireAdminPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect('/login');
  }
  return session;
}

const OPTIONAL_NEW_COLUMNS = [
  'salam_pembuka',
  'qris_url',
  'closing_text',
  'quote_title',
  'map_link_kado_fisik',
  'portfolio_consent',
  'show_in_portfolio',
  'testimonial_text',
  'testimonial_rating',
  'photo_mode',
  'avatar_style',
];

function findMissingOptionalColumn(error) {
  const msg = String(error?.message || '').toLowerCase();
  if (!msg) return null;
  const isMissingSchema =
    msg.includes('does not exist') ||
    msg.includes('schema cache') ||
    msg.includes('could not find');
  if (!isMissingSchema) return null;
  return OPTIONAL_NEW_COLUMNS.find((col) => msg.includes(col)) || null;
}

function sanitizePortfolioConsent(raw) {
  if (raw === 'card_only' || raw === 'with_link') return raw;
  return 'none';
}

function sanitizeTestimonialText(raw) {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim().slice(0, 280);
  return trimmed || null;
}

function sanitizeTestimonialRating(raw) {
  if (raw === null || raw === undefined || raw === '') return null;
  const num = Number(raw);
  if (!Number.isFinite(num)) return null;
  const clamped = Math.round(num);
  if (clamped < 1 || clamped > 5) return null;
  return clamped;
}

async function updateInvitationWithOptionalColumns(id, payload) {
  const workingPayload = { ...payload };
  let { error } = await dbClient.from('invitations').update(workingPayload).eq('id', id);

  let attempts = 0;
  while (error && attempts < OPTIONAL_NEW_COLUMNS.length) {
    const missingCol = findMissingOptionalColumn(error);
    if (!missingCol || !(missingCol in workingPayload)) break;
    delete workingPayload[missingCol];
    const retry = await dbClient.from('invitations').update(workingPayload).eq('id', id);
    error = retry.error;
    attempts += 1;
  }

  return { error };
}

function sanitizeOptionalMapUrl(raw) {
  if (!raw || typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

function sanitizeTierPayload(tier, formData, fallbackTheme = 'luxury', templateSettings = null) {
  const cfg = getTierConfig(tier);

  const requestedTheme = formData.theme || fallbackTheme;
  const safeTheme = canUseTheme(tier, requestedTheme, templateSettings)
    ? requestedTheme
    : canUseTheme(tier, fallbackTheme, templateSettings)
    ? fallbackTheme
    : 'luxury';
  const requestedColor = formData.themeColor || getDefaultColorForTier(tier, safeTheme, templateSettings);
  const safeColor = canUseColor(tier, safeTheme, requestedColor, templateSettings)
    ? requestedColor
    : getDefaultColorForTier(tier, safeTheme, templateSettings);

  const validGreetingIds = new Set(GREETING_PRESETS.map((p) => p.id));
  const safeSalamPembuka = validGreetingIds.has(formData.salamPembuka)
    ? formData.salamPembuka
    : 'universal';
  const safeClosingText =
    typeof formData.closingText === 'string' && formData.closingText.trim()
      ? formData.closingText.trim()
      : null;
  const safeQuoteTitle =
    typeof formData.quoteTitle === 'string' && formData.quoteTitle.trim()
      ? formData.quoteTitle.trim().slice(0, 80)
      : null;

  let safeLoveStory = Array.isArray(formData.loveStory) ? formData.loveStory : [];
  if (!cfg.allowLoveStory) {
    safeLoveStory = [];
  } else if (safeLoveStory.length > cfg.maxLoveStory) {
    safeLoveStory = safeLoveStory.slice(0, cfg.maxLoveStory);
  }

  let safeHouseRules = Array.isArray(formData.houseRules) ? formData.houseRules : [];
  if (!cfg.allowHouseRules) {
    safeHouseRules = [];
  } else if (safeHouseRules.length > cfg.maxHouseRules) {
    safeHouseRules = safeHouseRules.slice(0, cfg.maxHouseRules);
  }

  let safeGaleri = Array.isArray(formData.fotoGaleri)
    ? formData.fotoGaleri.filter((u) => typeof u === 'string' && u.trim() !== '')
    : [];
  if (cfg.maxGallery === 0) {
    safeGaleri = [];
  } else if (safeGaleri.length > cfg.maxGallery) {
    safeGaleri = safeGaleri.slice(0, cfg.maxGallery);
  }

  const maxBanks = cfg.maxBankAccounts || 0;
  let safeBanks =
    cfg.allowDigitalGift && Array.isArray(formData.bankAccounts)
      ? formData.bankAccounts.filter((b) => (b.bankName || b.bank_name) && (b.accountNumber || b.account_number))
      : [];
  if (maxBanks > 0 && safeBanks.length > maxBanks) {
    safeBanks = safeBanks.slice(0, maxBanks);
  }

  const safeQrisUrl =
    cfg.allowQris && typeof formData.qrisUrl === 'string' && formData.qrisUrl.trim()
      ? formData.qrisUrl.trim()
      : null;

  const rawPhotoMode = String(formData.photoMode || '').trim().toLowerCase();
  let safePhotoMode = 'photo';
  if (rawPhotoMode === 'no-photo') {
    safePhotoMode = 'no-photo';
  } else if (rawPhotoMode.startsWith('custom:')) {
    let c = 'photo';
    let p = 'photo';
    let g = 'show';
    rawPhotoMode
      .slice('custom:'.length)
      .split(',')
      .forEach((pair) => {
        const [k, val] = pair.split('=').map((s) => (s || '').trim());
        if (k === 'c' && (val === 'photo' || val === 'ornament')) c = val;
        if (k === 'p' && (val === 'photo' || val === 'watercolor' || val === 'monogram')) p = val;
        if (k === 'g' && (val === 'show' || val === 'hide')) g = val;
      });
    if (c === 'photo' && p === 'photo' && g === 'show') {
      safePhotoMode = 'photo';
    } else if (c === 'ornament' && p !== 'photo' && g === 'hide') {
      safePhotoMode = 'no-photo';
    } else {
      safePhotoMode = `custom:c=${c},p=${p},g=${g}`;
    }
  }

  const rawStyle = String(formData.avatarStyle || '').trim().toLowerCase();
  const safeAvatarStyle =
    rawStyle === 'adat'
      ? 'adat'
      : rawStyle === 'universal' || rawStyle === 'formal'
      ? 'universal'
      : rawStyle === 'monogram'
      ? 'monogram'
      : 'islamic';

  return {
    cfg,
    safeTheme,
    safeColor,
    safeSalamPembuka,
    safeClosingText,
    safeQuoteTitle,
    safeQrisUrl,
    safeLoveStory,
    safeHouseRules,
    safeGaleri,
    safeBanks,
    safePhysicalGift: cfg.allowPhysicalGift ? formData.alamatKadoFisik || null : null,
    safePhysicalGiftMap: cfg.allowPhysicalGift ? sanitizeOptionalMapUrl(formData.mapLinkKadoFisik) : null,
    safeVideoPrewedding: cfg.allowVideoPrewedding ? formData.videoPrewedding || null : null,
    safePhotoMode,
    safeAvatarStyle,
  };
}

export async function generateSecureSlug(namaWanita, namaPria) {
  const baseW = namaWanita ? namaWanita.toLowerCase().trim() : 'wanita';
  const baseP = namaPria ? namaPria.toLowerCase().trim() : 'pria';
  const baseSlug = `${baseW}-${baseP}`
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-');
  const randomChars = Math.random().toString(36).substring(2, 6);
  return `${baseSlug || 'undangan'}-${randomChars}`;
}

function generateOrderCode() {
  const yr = new Date().getFullYear();
  const rnd = Math.floor(1000 + Math.random() * 9000);
  return `FLX-${yr}-${rnd}`;
}

function generateSecureToken(bytes = 8) {
  const arr = new Uint8Array(bytes);
  globalThis.crypto.getRandomValues(arr);
  return Array.from(arr, (b) => b.toString(16).padStart(2, '0')).join('');
}

function isDemoInvitation(inv) {
  return Boolean(
    inv && typeof inv.slug === 'string' && (inv.slug === 'master-demo' || inv.slug.startsWith('demo-'))
  );
}

// ==========================================
// PUBLIC ORDER FLOW
// ==========================================
export async function createPublicOrder(orderPayload) {
  const templateSettings = await getPublicTemplateSettings();
  const tier = ['basic', 'premium', 'exclusive'].includes(orderPayload?.tier)
    ? orderPayload.tier
    : 'premium';
  const requestedTheme = orderPayload?.theme || 'luxury';
  const safeTheme = canUseTheme(tier, requestedTheme, templateSettings) ? requestedTheme : 'luxury';
  const safeColor = orderPayload?.themeColor || getDefaultColorForTheme(safeTheme);

  const customerName = String(orderPayload?.customerName || '').trim();
  const customerWhatsapp = String(orderPayload?.customerWhatsapp || '').replace(/[^0-9+]/g, '').trim();
  const namaWanita = String(orderPayload?.namaWanita || '').trim();
  const namaPria = String(orderPayload?.namaPria || '').trim();
  const referralCode = String(orderPayload?.referralCode || '').trim().toUpperCase() || null;

  if (!customerName || !customerWhatsapp) {
    throw new Error('Nama pemesan dan nomor WhatsApp wajib diisi.');
  }

  const orderCode = generateOrderCode();

  const { data, error } = await dbClient
    .from('invitations')
    .insert([
      {
        status: 'pending_order',
        order_code: orderCode,
        tier,
        theme: safeTheme,
        theme_color: safeColor,
        customer_name: customerName,
        customer_whatsapp: customerWhatsapp,
        referral_code: referralCode,
        nama_wanita: namaWanita || null,
        nama_pria: namaPria || null,
        tanggal_akad: orderPayload?.tanggalAcara || null,
      },
    ])
    .select()
    .single();

  if (error) {
    console.error('Error creating public order:', error);
    throw new Error('Gagal mencatat pesanan. Silakan coba lagi.');
  }

  revalidatePath('/dashboard');

  return {
    success: true,
    orderCode: data.order_code || orderCode,
    tier,
    theme: safeTheme,
    themeColor: safeColor,
  };
}

// ==========================================
// DASHBOARD & ADMIN ORDER MANAGEMENT
// ==========================================
export async function getDashboardStats() {
  await requireAdminPage();
  const { data, error } = await dbClient
    .from('invitations')
    .select('slug, status, is_locked, expires_at');
  if (error || !data) return { total: 0, pending: 0, onboarding: 0, published: 0, locked: 0 };

  const clientRows = data.filter((d) => !isDemoInvitation(d));
  const now = Date.now();
  return {
    total: clientRows.length,
    pending: clientRows.filter((d) => d.status === 'pending_order').length,
    onboarding: clientRows.filter((d) => d.status === 'onboarding').length,
    published: clientRows.filter(
      (d) => d.status === 'published' && !d.is_locked && (!d.expires_at || new Date(d.expires_at).getTime() > now)
    ).length,
    locked: clientRows.filter(
      (d) => d.is_locked || (d.expires_at && new Date(d.expires_at).getTime() <= now)
    ).length,
  };
}

export async function getDashboardData(searchQuery = '', page = 1, limit = 8, sort = 'newest', statusFilter = 'all') {
  await requireAdminPage();
  const { data, error } = await dbClient.from('invitations').select('*');
  if (error || !data) return { data: [], totalPages: 0, totalItems: 0 };

  const now = Date.now();
  let rows = data.filter((d) => !isDemoInvitation(d));

  if (statusFilter && statusFilter !== 'all') {
    if (statusFilter === 'locked') {
      rows = rows.filter((d) => d.is_locked || (d.expires_at && new Date(d.expires_at).getTime() <= now));
    } else if (statusFilter === 'published') {
      rows = rows.filter(
        (d) => d.status === 'published' && !d.is_locked && (!d.expires_at || new Date(d.expires_at).getTime() > now)
      );
    } else {
      rows = rows.filter((d) => d.status === statusFilter);
    }
  }

  const trimmedQuery = String(searchQuery || '').trim().toLowerCase();
  if (trimmedQuery) {
    rows = rows.filter((d) => {
      const fields = [
        d.nama_wanita,
        d.nama_pria,
        d.slug,
        d.tier,
        d.order_code,
        d.customer_name,
        d.customer_whatsapp,
        d.referral_code,
      ];
      return fields.some((f) => typeof f === 'string' && f.toLowerCase().includes(trimmedQuery));
    });
  }

  const compareStr = (a, b, asc = true) => {
    const av = String(a || '').toLowerCase();
    const bv = String(b || '').toLowerCase();
    if (av < bv) return asc ? -1 : 1;
    if (av > bv) return asc ? 1 : -1;
    return 0;
  };
  const compareDate = (a, b, asc = true) => {
    const av = a ? new Date(a).getTime() : 0;
    const bv = b ? new Date(b).getTime() : 0;
    return asc ? av - bv : bv - av;
  };

  rows.sort((a, b) => {
    switch (sort) {
      case 'oldest':
        return compareDate(a.created_at, b.created_at, true);
      case 'updated_new':
        return compareDate(a.updated_at, b.updated_at, false);
      case 'updated_old':
        return compareDate(a.updated_at, b.updated_at, true);
      case 'name_asc':
        return compareStr(a.nama_wanita || a.customer_name, b.nama_wanita || b.customer_name, true);
      case 'name_desc':
        return compareStr(a.nama_wanita || a.customer_name, b.nama_wanita || b.customer_name, false);
      case 'tier_asc':
        return compareStr(a.tier, b.tier, true);
      case 'tier_desc':
        return compareStr(a.tier, b.tier, false);
      case 'newest':
      default:
        return compareDate(a.created_at, b.created_at, false);
    }
  });

  const totalItems = rows.length;
  const totalPages = Math.ceil(totalItems / limit);
  const safePage = Math.max(1, page);
  const from = (safePage - 1) * limit;
  const paginated = rows.slice(from, from + limit);

  return { data: paginated, totalPages, totalItems };
}

export async function createTicket(formData) {
  await requireAdmin();
  const templateSettings = await getPublicTemplateSettings();
  const tierPilihan = ['basic', 'premium', 'exclusive'].includes(formData.get('tier'))
    ? formData.get('tier')
    : 'basic';
  const themePilihan = formData.get('theme') || 'luxury';
  const safeTheme = canUseTheme(tierPilihan, themePilihan, templateSettings) ? themePilihan : 'luxury';
  const customerName = String(formData.get('customer_name') || '').trim() || null;
  const rawWa = String(formData.get('customer_whatsapp') || '').replace(/[^0-9]/g, '').trim();
  const customerWhatsapp = rawWa
    ? rawWa.startsWith('0')
      ? '62' + rawWa.slice(1)
      : rawWa
    : null;

  const referralCode = String(formData.get('referral_code') || '')
    .trim()
    .toUpperCase()
    .replace(/\s+/g, '') || null;

  const onboardToken = generateSecureToken(8);
  const editToken = getTierConfig(tierPilihan).allowMagicEdit ? generateSecureToken(10) : null;

  const { data, error } = await dbClient
    .from('invitations')
    .insert([
      {
        status: 'onboarding',
        tier: tierPilihan,
        theme: safeTheme,
        theme_color: getDefaultColorForTheme(safeTheme),
        order_code: generateOrderCode(),
        customer_name: customerName,
        customer_whatsapp: customerWhatsapp,
        referral_code: referralCode,
        onboard_token: onboardToken,
        edit_token: editToken,
      },
    ])
    .select()
    .single();

  if (error) {
    console.error('Error create ticket:', error);
    throw new Error('Gagal membuat tiket: ' + error.message);
  }

  revalidatePath('/dashboard');
  revalidatePath('/dashboard/resellers');
  return data;
}

export async function activateOrderToOnboarding(id) {
  await requireAdmin();
  const onboardToken = generateSecureToken(8);

  const { data, error } = await dbClient
    .from('invitations')
    .update({
      status: 'onboarding',
      onboard_token: onboardToken,
    })
    .eq('id', id)
    .select()
    .single();

  if (error) throw new Error('Gagal mengaktifkan order ke onboarding.');
  revalidatePath('/dashboard');
  return data;
}

export async function extendInvitationExpiry(id, extraDays = 90) {
  await requireAdmin();
  const { data: invite } = await dbClient
    .from('invitations')
    .select('expires_at, tier')
    .eq('id', id)
    .single();

  if (!invite) throw new Error('Undangan tidak ditemukan.');
  const baseTime =
    invite.expires_at && new Date(invite.expires_at).getTime() > Date.now()
      ? new Date(invite.expires_at).getTime()
      : Date.now();
  const nextExpiry = new Date(baseTime + extraDays * 24 * 60 * 60 * 1000).toISOString();

  const { error } = await dbClient
    .from('invitations')
    .update({ expires_at: nextExpiry, is_locked: false })
    .eq('id', id);

  if (error) throw new Error('Gagal memperpanjang masa aktif.');
  revalidatePath('/dashboard');
  return nextExpiry;
}

export async function deleteTicket(id) {
  await requireAdmin();
  let invite = null;
  const withQris = await dbClient
    .from('invitations')
    .select('slug, foto_wanita, foto_pria, foto_sampul, qris_url')
    .eq('id', id)
    .maybeSingle();
  if (withQris.error && isMissingOptionalColumnError(withQris.error)) {
    const withoutQris = await dbClient
      .from('invitations')
      .select('slug, foto_wanita, foto_pria, foto_sampul')
      .eq('id', id)
      .maybeSingle();
    invite = withoutQris.data;
  } else {
    invite = withQris.data;
  }

  if (invite && isDemoInvitation(invite)) {
    throw new Error('Data demo tidak dapat dihapus dari Ruang Kendali.');
  }

  const { data: galleries } = await dbClient
    .from('galleries')
    .select('image_url')
    .eq('invitation_id', id);

  const urlsToDelete = [];
  if (invite) {
    if (invite.foto_wanita) urlsToDelete.push(invite.foto_wanita);
    if (invite.foto_pria) urlsToDelete.push(invite.foto_pria);
    if (invite.foto_sampul) urlsToDelete.push(invite.foto_sampul);
    if (invite.qris_url) urlsToDelete.push(invite.qris_url);
  }
  if (galleries) {
    galleries.forEach((g) => {
      if (g.image_url) urlsToDelete.push(g.image_url);
    });
  }

  const { error } = await dbClient.from('invitations').delete().eq('id', id);
  if (error) throw new Error('Gagal menghapus klien');

  await deleteCloudinaryUrls(urlsToDelete);
  revalidatePath('/dashboard');
}

export async function toggleLock(id, currentStatus) {
  await requireAdmin();
  const { error } = await dbClient
    .from('invitations')
    .update({ is_locked: !currentStatus })
    .eq('id', id);
  if (error) throw new Error('Gagal mengubah status keamanan');
  revalidatePath('/dashboard');
}

// ==========================================
// ONBOARDING, ADMIN EDIT & MAGIC EDIT
// ==========================================
export async function submitOnboardingData(token, formData) {
  const { data: invite, error: checkError } = await dbClient
    .from('invitations')
    .select('id, tier, theme, theme_color')
    .eq('onboard_token', token)
    .single();

  if (checkError || !invite) throw new Error('Tiket tidak valid atau sudah kadaluarsa.');

  const templateSettings = await getPublicTemplateSettings();
  const tier = invite.tier || 'basic';
  const secureSlug = await generateSecureSlug(formData.namaWanita, formData.namaPria);
  const sanitized = sanitizeTierPayload(tier, formData, invite.theme || 'luxury', templateSettings);
  const expiresAt = computeExpiryDate(tier);

  const { error: updateError } = await updateInvitationWithOptionalColumns(invite.id, {
    theme: sanitized.safeTheme,
    theme_color: sanitized.safeColor,
    photo_mode: sanitized.safePhotoMode,
    avatar_style: sanitized.safeAvatarStyle,
    salam_pembuka: sanitized.safeSalamPembuka,
    qris_url: sanitized.safeQrisUrl,
    closing_text: sanitized.safeClosingText,
    nama_wanita: formData.namaWanita,
    nama_lengkap_wanita: formData.namaLengkapWanita,
    nama_ayah_wanita: formData.ayahWanita,
    nama_ibu_wanita: formData.ibuWanita,
    nama_pria: formData.namaPria,
    nama_lengkap_pria: formData.namaLengkapPria,
    nama_ayah_pria: formData.ayahPria,
    nama_ibu_pria: formData.ibuPria,
    tanggal_akad: formData.tanggalAkad || null,
    waktu_akad: formData.waktuAkad,
    tempat_akad: formData.tempatAkad,
    map_link_akad: formData.mapLinkAkad,
    tanggal_resepsi: formData.tanggalResepsi || null,
    waktu_resepsi: formData.waktuResepsi,
    tempat_resepsi: formData.tempatResepsi,
    map_link_resepsi: formData.mapLinkResepsi,
    foto_wanita: formData.fotoWanita,
    foto_pria: formData.fotoPria,
    foto_sampul: formData.fotoSampul,
    alamat_kado_fisik: sanitized.safePhysicalGift,
    map_link_kado_fisik: sanitized.safePhysicalGiftMap,
    music_url: formData.musicUrl,
    quotes: formData.quotes,
    quote_title: sanitized.safeQuoteTitle,
    house_rules: sanitized.safeHouseRules.length > 0 ? JSON.stringify(sanitized.safeHouseRules) : null,
    video_prewedding: sanitized.safeVideoPrewedding,
    love_story: sanitized.safeLoveStory.length > 0 ? JSON.stringify(sanitized.safeLoveStory) : null,
    portfolio_consent: sanitizePortfolioConsent(formData.portfolioConsent),
    show_in_portfolio: false,
    testimonial_text: sanitizeTestimonialText(formData.testimonialText),
    testimonial_rating: sanitizeTestimonialRating(formData.testimonialRating),
    slug: secureSlug,
    status: 'published',
    onboard_token: null,
    expires_at: expiresAt,
  });

  if (updateError) {
    console.error('Error update invitations in submitOnboardingData:', updateError);
    throw new Error('Gagal menyimpan data utama: ' + updateError.message);
  }

  if (sanitized.safeBanks.length > 0) {
    const banksToInsert = sanitized.safeBanks.map((bank) => ({
      invitation_id: invite.id,
      bank_name: bank.bankName || bank.bank_name,
      account_number: bank.accountNumber || bank.account_number,
      account_name: bank.accountName || bank.account_name,
    }));
    const { error: bankErr } = await dbClient.from('bank_accounts').insert(banksToInsert);
    if (bankErr) {
      console.error('Error insert bank_accounts:', bankErr);
      throw new Error('Data tersimpan, namun gagal menyimpan rekening: ' + bankErr.message);
    }
  }

  if (sanitized.safeGaleri.length > 0) {
    const galleriesToInsert = sanitized.safeGaleri.map((url, index) => ({
      invitation_id: invite.id,
      image_url: url,
      position: index,
    }));
    const { error: galErr } = await dbClient.from('galleries').insert(galleriesToInsert);
    if (galErr) {
      console.error('Error insert galleries:', galErr);
      throw new Error('Data tersimpan, namun gagal menyimpan galeri: ' + galErr.message);
    }
  }

  revalidatePath('/dashboard');
  return secureSlug;
}

export async function updateClientByAdmin(id, formData) {
  await requireAdmin();
  let invite = null;
  const withQris = await dbClient
    .from('invitations')
    .select('slug, status, tier, edit_token, expires_at, foto_wanita, foto_pria, foto_sampul, qris_url')
    .eq('id', id)
    .maybeSingle();
  if (withQris.error && isMissingOptionalColumnError(withQris.error)) {
    const withoutQris = await dbClient
      .from('invitations')
      .select('slug, status, tier, edit_token, expires_at, foto_wanita, foto_pria, foto_sampul')
      .eq('id', id)
      .maybeSingle();
    invite = withoutQris.data;
  } else {
    invite = withQris.data;
  }

  if (!invite) throw new Error('Data undangan tidak ditemukan.');

  const { data: oldGalleries } = await dbClient
    .from('galleries')
    .select('image_url')
    .eq('invitation_id', id);

  const isDemo = isDemoInvitation(invite);
  let finalSlug = isDemo ? invite.slug : formData.slug?.trim();
  if (!finalSlug) {
    finalSlug = invite.slug || (await generateSecureSlug(formData.namaWanita, formData.namaPria));
  }

  if (!isDemo && finalSlug !== invite.slug) {
    const { data: existingSlug } = await dbClient
      .from('invitations')
      .select('id')
      .eq('slug', finalSlug)
      .maybeSingle();
    if (existingSlug) throw new Error(`Link /${finalSlug} sudah dipakai oleh klien lain!`);
  }

  const isMasterDemo = invite?.slug === 'master-demo';
  const templateSettings = await getPublicTemplateSettings();
  const newTier = isMasterDemo ? 'exclusive' : formData.tier || 'basic';
  const sanitized = sanitizeTierPayload(
    newTier,
    isMasterDemo ? { ...formData, theme: 'luxury', themeColor: 'gold', qrisUrl: DEMO_QRIS_DATA_URI } : formData,
    isMasterDemo ? 'luxury' : formData.theme || 'luxury',
    templateSettings
  );
  const nextExpiry =
    invite.tier !== newTier || !invite.expires_at ? computeExpiryDate(newTier) : invite.expires_at;

  const nextEditToken = isDemo
    ? invite.edit_token
    : sanitized.cfg.allowMagicEdit
    ? invite.edit_token || generateSecureToken(10)
    : null;

  const { error: updateError } = await updateInvitationWithOptionalColumns(id, {
    tier: newTier,
    theme: sanitized.safeTheme,
    theme_color: sanitized.safeColor,
    photo_mode: sanitized.safePhotoMode,
    avatar_style: sanitized.safeAvatarStyle,
    salam_pembuka: sanitized.safeSalamPembuka,
    qris_url: isMasterDemo ? DEMO_QRIS_DATA_URI : sanitized.safeQrisUrl,
    closing_text: sanitized.safeClosingText,
    slug: finalSlug,
    nama_wanita: formData.namaWanita,
    nama_lengkap_wanita: formData.namaLengkapWanita,
    nama_ayah_wanita: formData.ayahWanita,
    nama_ibu_wanita: formData.ibuWanita,
    nama_pria: formData.namaPria,
    nama_lengkap_pria: formData.namaLengkapPria,
    nama_ayah_pria: formData.ayahPria,
    nama_ibu_pria: formData.ibuPria,
    tanggal_akad: formData.tanggalAkad || null,
    waktu_akad: formData.waktuAkad,
    tempat_akad: formData.tempatAkad,
    map_link_akad: formData.mapLinkAkad,
    tanggal_resepsi: formData.tanggalResepsi || null,
    waktu_resepsi: formData.waktuResepsi,
    tempat_resepsi: formData.tempatResepsi,
    map_link_resepsi: formData.mapLinkResepsi,
    foto_wanita: formData.fotoWanita,
    foto_pria: formData.fotoPria,
    foto_sampul: formData.fotoSampul,
    alamat_kado_fisik: sanitized.safePhysicalGift,
    map_link_kado_fisik: sanitized.safePhysicalGiftMap,
    music_url: formData.musicUrl,
    quotes: formData.quotes,
    quote_title: sanitized.safeQuoteTitle,
    house_rules: sanitized.safeHouseRules.length > 0 ? JSON.stringify(sanitized.safeHouseRules) : null,
    video_prewedding: sanitized.safeVideoPrewedding,
    love_story: sanitized.safeLoveStory.length > 0 ? JSON.stringify(sanitized.safeLoveStory) : null,
    status: 'published',
    onboard_token: null,
    edit_token: nextEditToken,
    expires_at: nextExpiry,
    referral_code: isDemo
      ? null
      : String(formData.referralCode || '')
          .trim()
          .toUpperCase()
          .replace(/\s+/g, '') || null,
  });

  if (updateError) throw new Error('Error DB: ' + updateError.message);

  await dbClient.from('bank_accounts').delete().eq('invitation_id', id);
  if (sanitized.safeBanks.length > 0) {
    const banks = sanitized.safeBanks.map((b) => ({
      invitation_id: id,
      bank_name: b.bankName || b.bank_name,
      account_number: b.accountNumber || b.account_number,
      account_name: b.accountName || b.account_name,
    }));
    await dbClient.from('bank_accounts').insert(banks);
  }

  await dbClient.from('galleries').delete().eq('invitation_id', id);
  if (sanitized.safeGaleri.length > 0) {
    const galleriesToInsert = sanitized.safeGaleri.map((url, index) => ({
      invitation_id: id,
      image_url: url,
      position: index,
    }));
    await dbClient.from('galleries').insert(galleriesToInsert);
  }

  // Delete replaced/removed Cloudinary images only AFTER DB save succeeds
  const urlsToDelete = [];
  if (invite.foto_wanita && invite.foto_wanita !== formData.fotoWanita) urlsToDelete.push(invite.foto_wanita);
  if (invite.foto_pria && invite.foto_pria !== formData.fotoPria) urlsToDelete.push(invite.foto_pria);
  if (invite.foto_sampul && invite.foto_sampul !== formData.fotoSampul) urlsToDelete.push(invite.foto_sampul);
  if (invite.qris_url && invite.qris_url !== sanitized.safeQrisUrl) urlsToDelete.push(invite.qris_url);
  if (oldGalleries) {
    oldGalleries.forEach((g) => {
      if (g.image_url && !sanitized.safeGaleri.includes(g.image_url)) {
        urlsToDelete.push(g.image_url);
      }
    });
  }
  await deleteCloudinaryUrls(urlsToDelete);

  revalidatePath('/dashboard');
  revalidatePath('/dashboard/resellers');
  if (isDemo) {
    revalidatePath('/dashboard/templates');
    THEME_CATALOG.forEach((t) => revalidatePath(t.demoSlug));
  }
  revalidatePath(`/${finalSlug}`);
  return finalSlug;
}

export async function getInvitationForAdmin(id) {
  await requireAdmin();
  if (!id) return null;

  let { data, error } = await dbClient
    .from('invitations')
    .select('*, bank_accounts(*), galleries(*)')
    .eq('id', id)
    .maybeSingle();

  if (error || !data) {
    const base = await dbClient.from('invitations').select('*').eq('id', id).maybeSingle();
    if (!base.data) return null;
    const [{ data: banks }, { data: gals }] = await Promise.all([
      dbClient.from('bank_accounts').select('*').eq('invitation_id', id),
      dbClient.from('galleries').select('*').eq('invitation_id', id).order('position', { ascending: true }),
    ]);
    data = { ...base.data, bank_accounts: banks || [], galleries: gals || [] };
  }

  return data;
}

export async function getDemoInvitationsForAdmin() {
  await requireAdminPage();
  const { data } = await dbClient.from('invitations').select('id, slug, theme, nama_wanita, nama_pria, updated_at');
  const map = {};
  (data || []).forEach((row) => {
    if (isDemoInvitation(row)) {
      const themeId = row.slug.replace(/^demo-/, '');
      map[themeId] = row;
    }
  });
  return map;
}

export async function getMasterDemoForAdmin() {
  await requireAdminPage();
  const { data } = await dbClient
    .from('invitations')
    .select('id, slug, nama_wanita, nama_pria, updated_at')
    .eq('slug', 'master-demo')
    .maybeSingle();
  return data || null;
}

export async function ensureMasterDemoInvitation() {
  await requireAdmin();
  const { data: existing } = await dbClient
    .from('invitations')
    .select('id, slug')
    .eq('slug', 'master-demo')
    .maybeSingle();

  if (existing?.id) {
    return existing.id;
  }

  const seed = getBuiltInMasterDemo();
  const { id: _unusedId, bank_accounts: seedBanks = [], galleries: seedGalleries = [], ...seedFields } = seed || {};

  const insertPayload = {
    ...seedFields,
    slug: 'master-demo',
    tier: 'exclusive',
    theme: 'luxury',
    theme_color: 'gold',
    qris_url: DEMO_QRIS_DATA_URI,
    status: 'published',
    is_locked: false,
    onboard_token: null,
    edit_token: generateSecureToken(10),
    order_code: 'FLX-MASTER-DEMO',
  };

  let createdRes = await dbClient.from('invitations').insert([insertPayload]).select('id').single();
  if (createdRes.error && isMissingOptionalColumnError(createdRes.error)) {
    const fallbackPayload = { ...insertPayload };
    OPTIONAL_NEW_COLUMNS.forEach((col) => delete fallbackPayload[col]);
    createdRes = await dbClient.from('invitations').insert([fallbackPayload]).select('id').single();
  }

  if (createdRes.error || !createdRes.data) {
    console.error('Error creating master demo:', createdRes.error);
    throw new Error('Gagal menyiapkan Data Demo Utama: ' + (createdRes.error?.message || 'unknown error'));
  }

  const createdId = createdRes.data.id;
  if (seedBanks.length > 0) {
    await dbClient.from('bank_accounts').insert(
      seedBanks.map((b) => ({
        invitation_id: createdId,
        bank_name: b.bank_name,
        account_number: b.account_number,
        account_name: b.account_name,
      }))
    );
  }
  if (seedGalleries.length > 0) {
    await dbClient.from('galleries').insert(
      seedGalleries.map((g, idx) => ({
        invitation_id: createdId,
        image_url: g.image_url,
        position: typeof g.position === 'number' ? g.position : idx,
      }))
    );
  }

  revalidatePath('/dashboard/templates');
  THEME_CATALOG.forEach((t) => revalidatePath(t.demoSlug));
  return createdId;
}

export async function ensureDemoInvitation(themeId) {
  await requireAdmin();
  const tpl = THEME_CATALOG.find((t) => t.id === themeId);
  if (!tpl) throw new Error('Tema tidak ditemukan.');

  const slug = `demo-${themeId}`;
  const { data: existing } = await dbClient
    .from('invitations')
    .select('id, slug')
    .eq('slug', slug)
    .maybeSingle();

  if (existing?.id) {
    return existing.id;
  }

  const seed = getBuiltInDemoInvitation(slug);
  const { id: _unusedId, bank_accounts: seedBanks = [], galleries: seedGalleries = [], ...seedFields } = seed || {};

  const insertPayload = {
    ...seedFields,
    slug,
    theme: themeId,
    status: 'published',
    is_locked: false,
    onboard_token: null,
    edit_token: generateSecureToken(10),
    order_code: `DEMO-${themeId.toUpperCase()}`,
  };

  let createdRes = await dbClient
    .from('invitations')
    .insert([insertPayload])
    .select('id')
    .single();
  if (createdRes.error && isMissingOptionalColumnError(createdRes.error)) {
    const fallbackPayload = { ...insertPayload };
    OPTIONAL_NEW_COLUMNS.forEach((col) => delete fallbackPayload[col]);
    createdRes = await dbClient.from('invitations').insert([fallbackPayload]).select('id').single();
  }

  if (createdRes.error || !createdRes.data) {
    console.error('Error creating demo invitation:', createdRes.error);
    throw new Error('Gagal menyiapkan konten demo: ' + (createdRes.error?.message || 'unknown error'));
  }
  const created = createdRes.data;

  if (seedBanks.length > 0) {
    await dbClient.from('bank_accounts').insert(
      seedBanks.map((b) => ({
        invitation_id: created.id,
        bank_name: b.bank_name,
        account_number: b.account_number,
        account_name: b.account_name,
      }))
    );
  }

  if (seedGalleries.length > 0) {
    await dbClient.from('galleries').insert(
      seedGalleries.map((g, idx) => ({
        invitation_id: created.id,
        image_url: g.image_url,
        position: typeof g.position === 'number' ? g.position : idx,
      }))
    );
  }

  revalidatePath('/dashboard/templates');
  revalidatePath(`/${slug}`);
  return created.id;
}

export async function updateClientByToken(token, formData) {
  let invite = null;
  let error = null;
  const withQris = await dbClient
    .from('invitations')
    .select('id, slug, tier, theme, is_locked, expires_at, foto_wanita, foto_pria, foto_sampul, qris_url')
    .eq('edit_token', token)
    .maybeSingle();

  if (withQris.error && isMissingOptionalColumnError(withQris.error)) {
    const withoutQris = await dbClient
      .from('invitations')
      .select('id, slug, tier, theme, is_locked, expires_at, foto_wanita, foto_pria, foto_sampul')
      .eq('edit_token', token)
      .maybeSingle();
    invite = withoutQris.data;
    error = withoutQris.error;
  } else {
    invite = withQris.data;
    error = withQris.error;
  }

  if (error || !invite) throw new Error('Token tidak valid.');
  if (isDemoInvitation(invite)) {
    throw new Error('Akses Ditolak: Konten demo hanya dapat diubah oleh Admin.');
  }
  if (!getTierConfig(invite.tier).allowMagicEdit) {
    throw new Error('Magic Edit Mandiri hanya tersedia mulai Paket Premium.');
  }
  if (invite.is_locked) throw new Error('Akses Ditolak: Undangan ini telah dikunci oleh Admin.');
  if (invite.expires_at && new Date(invite.expires_at).getTime() <= Date.now()) {
    throw new Error('Masa aktif undangan telah habis. Hubungi Admin untuk perpanjangan.');
  }

  const templateSettings = await getPublicTemplateSettings();
  const tier = invite.tier || 'basic';
  const sanitized = sanitizeTierPayload(tier, formData, invite.theme || 'luxury', templateSettings);

  const { data: oldGalleries } = await dbClient
    .from('galleries')
    .select('image_url')
    .eq('invitation_id', invite.id);

  const { error: updateError } = await updateInvitationWithOptionalColumns(invite.id, {
    theme: sanitized.safeTheme,
    theme_color: sanitized.safeColor,
    photo_mode: sanitized.safePhotoMode,
    avatar_style: sanitized.safeAvatarStyle,
    salam_pembuka: sanitized.safeSalamPembuka,
    qris_url: sanitized.safeQrisUrl,
    closing_text: sanitized.safeClosingText,
    nama_wanita: formData.namaWanita,
    nama_lengkap_wanita: formData.namaLengkapWanita,
    nama_ayah_wanita: formData.ayahWanita,
    nama_ibu_wanita: formData.ibuWanita,
    nama_pria: formData.namaPria,
    nama_lengkap_pria: formData.namaLengkapPria,
    nama_ayah_pria: formData.ayahPria,
    nama_ibu_pria: formData.ibuPria,
    tanggal_akad: formData.tanggalAkad || null,
    waktu_akad: formData.waktuAkad,
    tempat_akad: formData.tempatAkad,
    map_link_akad: formData.mapLinkAkad,
    tanggal_resepsi: formData.tanggalResepsi || null,
    waktu_resepsi: formData.waktuResepsi,
    tempat_resepsi: formData.tempatResepsi,
    map_link_resepsi: formData.mapLinkResepsi,
    foto_wanita: formData.fotoWanita,
    foto_pria: formData.fotoPria,
    foto_sampul: formData.fotoSampul,
    alamat_kado_fisik: sanitized.safePhysicalGift,
    map_link_kado_fisik: sanitized.safePhysicalGiftMap,
    music_url: formData.musicUrl,
    quotes: formData.quotes,
    quote_title: sanitized.safeQuoteTitle,
    house_rules: sanitized.safeHouseRules.length > 0 ? JSON.stringify(sanitized.safeHouseRules) : null,
    video_prewedding: sanitized.safeVideoPrewedding,
    love_story: sanitized.safeLoveStory.length > 0 ? JSON.stringify(sanitized.safeLoveStory) : null,
    portfolio_consent: sanitizePortfolioConsent(formData.portfolioConsent),
    testimonial_text: sanitizeTestimonialText(formData.testimonialText),
    testimonial_rating: sanitizeTestimonialRating(formData.testimonialRating),
    updated_at: new Date().toISOString(),
  });

  if (updateError) throw new Error('Gagal menyimpan perubahan: ' + updateError.message);

  await dbClient.from('bank_accounts').delete().eq('invitation_id', invite.id);
  if (sanitized.safeBanks.length > 0) {
    const banks = sanitized.safeBanks.map((b) => ({
      invitation_id: invite.id,
      bank_name: b.bankName || b.bank_name,
      account_number: b.accountNumber || b.account_number,
      account_name: b.accountName || b.account_name,
    }));
    await dbClient.from('bank_accounts').insert(banks);
  }

  await dbClient.from('galleries').delete().eq('invitation_id', invite.id);
  if (sanitized.safeGaleri.length > 0) {
    const galleriesToInsert = sanitized.safeGaleri.map((url, index) => ({
      invitation_id: invite.id,
      image_url: url,
      position: index,
    }));
    await dbClient.from('galleries').insert(galleriesToInsert);
  }

  // Delete replaced/removed Cloudinary images only AFTER DB save succeeds
  const urlsToDelete = [];
  if (invite.foto_wanita && invite.foto_wanita !== formData.fotoWanita) urlsToDelete.push(invite.foto_wanita);
  if (invite.foto_pria && invite.foto_pria !== formData.fotoPria) urlsToDelete.push(invite.foto_pria);
  if (invite.foto_sampul && invite.foto_sampul !== formData.fotoSampul) urlsToDelete.push(invite.foto_sampul);
  if (invite.qris_url && invite.qris_url !== sanitized.safeQrisUrl) urlsToDelete.push(invite.qris_url);
  if (oldGalleries) {
    oldGalleries.forEach((g) => {
      if (g.image_url && !sanitized.safeGaleri.includes(g.image_url)) {
        urlsToDelete.push(g.image_url);
      }
    });
  }
  await deleteCloudinaryUrls(urlsToDelete);

  if (invite.slug) {
    revalidatePath(`/${invite.slug}`);
  }
}

// ==========================================
// GUESTBOOK & RSVP
// ==========================================
const ALLOWED_RSVP_STATUSES = ['Hadir', 'Masih Ragu', 'Tidak Hadir'];

function getRsvpCooldownMap() {
  if (!globalThis.__fluxRsvpCooldown) {
    globalThis.__fluxRsvpCooldown = new Map();
  }
  return globalThis.__fluxRsvpCooldown;
}

export async function submitRSVP(invitationId, formData) {
  // Honeypot anti-bot: silently accept if filled
  const honeypot = String(formData.get('website') || '').trim();
  if (honeypot) {
    return { success: true, isDemo: false };
  }

  const rawNama = String(formData.get('nama') || '').replace(/\s+/g, ' ').trim();
  const rawKehadiran = String(formData.get('kehadiran') || '').trim();
  const rawPesan = String(formData.get('pesan') || '').trim();

  if (!rawNama || rawNama.length > 80) {
    throw new Error('Nama harus diisi (maksimal 80 karakter).');
  }
  if (!ALLOWED_RSVP_STATUSES.includes(rawKehadiran)) {
    throw new Error('Pilihan konfirmasi kehadiran tidak valid.');
  }
  if (!rawPesan || rawPesan.length > 500) {
    throw new Error('Ucapan harus diisi (maksimal 500 karakter).');
  }

  const newData = {
    id: Math.random().toString(),
    nama: rawNama,
    kehadiran: rawKehadiran,
    pesan: rawPesan,
    created_at: new Date().toISOString(),
  };

  if (String(invitationId).startsWith('demo-')) {
    await new Promise((resolve) => setTimeout(resolve, 400));
    return {
      success: true,
      isDemo: true,
      data: newData,
      message: 'Pesan tersampaikan! (Demo Mode)',
    };
  }

  const { data: inv } = await dbClient
    .from('invitations')
    .select('slug, is_locked, expires_at')
    .eq('id', invitationId)
    .maybeSingle();

  if (!inv) {
    throw new Error('Undangan tidak ditemukan.');
  }

  if (isDemoInvitation(inv)) {
    await new Promise((resolve) => setTimeout(resolve, 400));
    return {
      success: true,
      isDemo: true,
      data: newData,
      message: 'Pesan tersampaikan! (Demo Mode)',
    };
  }

  if (inv.is_locked || isDateExpired(inv.expires_at)) {
    throw new Error('Buku tamu undangan ini sudah ditutup.');
  }

  // Light duplicate/double-submit guard (15s window)
  const cooldownMap = getRsvpCooldownMap();
  const now = Date.now();
  const cooldownKey = `${invitationId}:${rawNama.toLowerCase()}:${rawPesan.slice(0, 60).toLowerCase()}`;
  const lastTs = cooldownMap.get(cooldownKey);
  if (lastTs && now - lastTs < 15000) {
    throw new Error('Ucapan yang sama baru saja dikirim. Mohon tunggu sebentar.');
  }
  if (cooldownMap.size > 500) {
    for (const [k, ts] of cooldownMap.entries()) {
      if (now - ts > 60000) cooldownMap.delete(k);
    }
  }
  cooldownMap.set(cooldownKey, now);

  const { error } = await dbClient.from('guestbook').insert([
    {
      invitation_id: invitationId,
      nama: newData.nama,
      kehadiran: newData.kehadiran,
      pesan: newData.pesan,
    },
  ]);

  if (error) throw new Error('Gagal mengirim pesan: ' + error.message);

  revalidatePath('/[slug]', 'page');
  return { success: true, isDemo: false };
}

export async function getGuestbook(invitationId) {
  const idStr = String(invitationId || '');
  if (!idStr) return [];
  if (idStr.startsWith('demo-') || idStr === 'master-demo-id') {
    return getBuiltInDemoGuestbook(idStr);
  }

  const { data: invCheck } = await dbClient
    .from('invitations')
    .select('slug')
    .eq('id', invitationId)
    .maybeSingle();
  if (invCheck && isDemoInvitation(invCheck)) {
    return getBuiltInDemoGuestbook(idStr);
  }

  const { data, error } = await dbClient
    .from('guestbook')
    .select('*')
    .eq('invitation_id', invitationId)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Gagal mengambil buku tamu:', error);
    return [];
  }
  return data || [];
}

export async function deleteRSVP(guestbookId, editToken = null) {
  if (editToken) {
    const { data: invite } = await dbClient
      .from('invitations')
      .select('id, is_locked')
      .eq('edit_token', editToken)
      .single();
    if (!invite || invite.is_locked) {
      throw new Error('Token tidak valid atau undangan dikunci.');
    }
  } else {
    await requireAdmin();
  }

  const { error } = await dbClient.from('guestbook').delete().eq('id', guestbookId);
  if (error) throw new Error('Gagal menghapus pesan: ' + error.message);
  revalidatePath('/[slug]', 'page');
}

// ==========================================
// TEMPLATES & RESELLERS MANAGEMENT
// ==========================================
export async function getPublicTemplateSettings() {
  try {
    const { data, error } = await dbClient.from('template_settings').select('*');
    if (error || !data || data.length === 0) {
      return THEME_CATALOG.map((t) => ({
        theme_id: t.id,
        min_tier: t.minTier,
        is_active: true,
        custom_description: t.desc,
      }));
    }
    return data;
  } catch {
    return THEME_CATALOG.map((t) => ({
      theme_id: t.id,
      min_tier: t.minTier,
      is_active: true,
      custom_description: t.desc,
    }));
  }
}

export async function getTemplateSettings() {
  await requireAdminPage();
  return getPublicTemplateSettings();
}

export async function updateTemplateSetting(themeId, updates) {
  await requireAdmin();
  const payload = {
    theme_id: themeId,
    min_tier: updates.min_tier,
    is_active: updates.is_active,
    custom_description: updates.custom_description,
    updated_at: new Date().toISOString(),
  };
  const { error } = await dbClient
    .from('template_settings')
    .upsert(payload, { onConflict: 'theme_id' });
  if (error) throw new Error('Gagal menyimpan pengaturan template: ' + error.message);
  revalidatePath('/dashboard/templates');
  revalidatePath('/');
  return true;
}

export async function getActiveResellerOptions() {
  await requireAdminPage();
  const { data } = await dbClient
    .from('resellers')
    .select('id, name, code, commission_rate, status')
    .order('name', { ascending: true });
  return (data || []).filter((r) => r.status === 'Active');
}

export async function getResellersData() {
  await requireAdminPage();
  const [{ data: resellers }, { data: invites }] = await Promise.all([
    dbClient.from('resellers').select('*').order('created_at', { ascending: false }),
    dbClient
      .from('invitations')
      .select('id, slug, order_code, nama_wanita, nama_pria, customer_name, tier, status, referral_code, created_at')
      .order('created_at', { ascending: false }),
  ]);

  const safeResellers = resellers || [];
  const safeInvites = (invites || []).filter((i) => !isDemoInvitation(i));

  return safeResellers.map((r) => {
    const matched = safeInvites.filter(
      (i) => i.referral_code && i.referral_code.toUpperCase() === r.code.toUpperCase()
    );
    const confirmed = matched.filter((i) => i.status !== 'pending_order');
    const pending = matched.filter((i) => i.status === 'pending_order');
    return {
      ...r,
      sales: confirmed.length,
      pending_sales: pending.length,
      total_commission: confirmed.length * (Number(r.commission_rate) || 0),
      referrals: matched.map((i) => ({
        id: i.id,
        slug: i.slug,
        order_code: i.order_code,
        label:
          i.nama_wanita && i.nama_pria
            ? `${i.nama_wanita} & ${i.nama_pria}`
            : i.customer_name || i.order_code || 'Klien Undangan',
        tier: i.tier,
        status: i.status,
        created_at: i.created_at,
      })),
    };
  });
}

export async function createReseller(formData) {
  await requireAdmin();
  const name = String(formData.get('name') || '').trim();
  const code = String(formData.get('code') || '').trim().toUpperCase().replace(/\s+/g, '');
  const rawRate = Number(formData.get('commission_rate'));
  const commissionRate = Number.isFinite(rawRate) && rawRate >= 0 ? rawRate : 25000;
  const whatsapp = String(formData.get('whatsapp') || '').trim();

  if (!name || !code) throw new Error('Nama mitra dan kode kupon wajib diisi.');

  const { data: existing } = await dbClient
    .from('resellers')
    .select('id')
    .eq('code', code)
    .maybeSingle();
  if (existing) throw new Error(`Kode referral ${code} sudah dipakai mitra lain.`);

  const { data, error } = await dbClient
    .from('resellers')
    .insert([
      {
        name,
        code,
        commission_rate: commissionRate,
        whatsapp,
        status: 'Active',
      },
    ])
    .select()
    .single();

  if (error) throw new Error('Gagal menambah mitra: ' + error.message);
  revalidatePath('/dashboard/resellers');
  revalidatePath('/dashboard');
  return data;
}

export async function updateReseller(id, formData) {
  await requireAdmin();
  const name = String(formData.get('name') || '').trim();
  const code = String(formData.get('code') || '').trim().toUpperCase().replace(/\s+/g, '');
  const rawRate = Number(formData.get('commission_rate'));
  const commissionRate = Number.isFinite(rawRate) && rawRate >= 0 ? rawRate : 25000;
  const whatsapp = String(formData.get('whatsapp') || '').trim();

  if (!name || !code) throw new Error('Nama mitra dan kode kupon wajib diisi.');

  const { data: conflict } = await dbClient
    .from('resellers')
    .select('id')
    .eq('code', code)
    .maybeSingle();
  if (conflict && String(conflict.id) !== String(id)) {
    throw new Error(`Kode referral ${code} sudah dipakai mitra lain.`);
  }

  const { data, error } = await dbClient
    .from('resellers')
    .update({
      name,
      code,
      commission_rate: commissionRate,
      whatsapp,
    })
    .eq('id', id)
    .select()
    .single();

  if (error) throw new Error('Gagal memperbarui data mitra: ' + error.message);
  revalidatePath('/dashboard/resellers');
  revalidatePath('/dashboard');
  return data;
}

export async function deleteReseller(id) {
  await requireAdmin();
  const { error } = await dbClient.from('resellers').delete().eq('id', id);
  if (error) throw new Error('Gagal menghapus mitra: ' + error.message);
  revalidatePath('/dashboard/resellers');
  revalidatePath('/dashboard');
  return true;
}

export async function toggleResellerStatus(id, currentStatus) {
  await requireAdmin();
  const nextStatus = currentStatus === 'Active' ? 'Inactive' : 'Active';
  const { error } = await dbClient
    .from('resellers')
    .update({ status: nextStatus })
    .eq('id', id);
  if (error) throw new Error('Gagal mengubah status mitra.');
  revalidatePath('/dashboard/resellers');
  revalidatePath('/dashboard');
  return nextStatus;
}

// ==========================================
// ADMIN PROFILE & AUTH
// ==========================================
export async function getAdminProfile() {
  const session = await getAdminSession();
  if (!session) return null;

  const { data, error } = await dbClient
    .from('admin_settings')
    .select('username, display_name, email')
    .eq('username', session.sub || 'admin')
    .maybeSingle();

  if (error) {
    console.error('Gagal mengambil profil admin:', error);
    return null;
  }
  return data;
}

export async function updateAdminProfile(formData) {
  const session = await requireAdmin();
  const updates = {
    display_name: formData.get('displayName'),
    email: formData.get('email'),
  };

  const newPassword = formData.get('newPassword');
  if (newPassword && newPassword.trim() !== '') {
    updates.password = await hashPassword(newPassword.trim());
  }

  const { error } = await dbClient
    .from('admin_settings')
    .update(updates)
    .eq('username', session.sub || 'admin');

  if (error) throw new Error(error.message);

  revalidateTag('admin_auth');
  return true;
}

export async function loginAdmin(username, password) {
  try {
    const cleanUser = String(username || '').trim();
    const cleanPass = String(password || '');
    if (!cleanUser || !cleanPass) {
      return { success: false, error: 'Username dan password wajib diisi.' };
    }

    if (process.env.NEXT_PUBLIC_SUPABASE_URL && !process.env.SUPABASE_SERVICE_ROLE_KEY) {
      return {
        success: false,
        error: 'SUPABASE_SERVICE_ROLE_KEY belum terpasang di Environment Variables.',
      };
    }

    let { data, error } = await dbClient
      .from('admin_settings')
      .select('username, password')
      .eq('username', cleanUser)
      .maybeSingle();

    if (!data && !error) {
      const fallback = await dbClient
        .from('admin_settings')
        .select('username, password')
        .eq('id', 1)
        .maybeSingle();
      data = fallback.data;
      error = fallback.error;
    }

    if (error) {
      console.error('Error DB loginAdmin:', error);
      return {
        success: false,
        error: `Gagal terhubung ke tabel admin_settings (${error.message}). Pastikan skrip SQL sudah dijalankan.`,
      };
    }

    if (!data) {
      return {
        success: false,
        error: 'Akun admin belum tersedia di tabel admin_settings. Jalankan seed SQL terlebih dahulu.',
      };
    }

    const isMatch = cleanUser === data.username && (await verifyPassword(cleanPass, data.password));
    if (!isMatch) {
      return { success: false, error: 'Username atau Password salah!' };
    }

    if (needsPasswordRehash(data.password)) {
      try {
        const upgradedHash = await hashPassword(cleanPass);
        await dbClient
          .from('admin_settings')
          .update({ password: upgradedHash })
          .eq('username', data.username);
      } catch (rehashErr) {
        console.warn('Password rehash skipped:', rehashErr?.message);
      }
    }

    const token = await createAdminToken(data.username);
    const cookieStore = await cookies();
    const headerList = await headers();
    const forwardedProto = headerList.get('x-forwarded-proto') || '';
    const origin = headerList.get('origin') || '';
    const isHttps = forwardedProto.includes('https') || origin.startsWith('https://');

    cookieStore.set('flux_admin_session', token, {
      httpOnly: true,
      secure: isHttps,
      sameSite: isHttps ? 'none' : 'lax',
      partitioned: isHttps,
      maxAge: 60 * 60 * 24,
      path: '/',
    });

    return { success: true };
  } catch (err) {
    console.error('Unexpected loginAdmin error:', err);
    return {
      success: false,
      error: err?.message || 'Terjadi kesalahan saat memproses login.',
    };
  }
}

export async function logoutAdmin() {
  const cookieStore = await cookies();
  const headerList = await headers();
  const forwardedProto = headerList.get('x-forwarded-proto') || '';
  const origin = headerList.get('origin') || '';
  const isHttps = forwardedProto.includes('https') || origin.startsWith('https://');

  cookieStore.set('flux_admin_session', '', {
    httpOnly: true,
    secure: isHttps,
    sameSite: isHttps ? 'none' : 'lax',
    partitioned: isHttps,
    maxAge: 0,
    path: '/',
  });
}

// ==========================================
// 11. PORTOFOLIO & TESTIMONI TERKURASI
// ==========================================
export async function getPublishedPortfolio() {
  try {
    const { data, error } = await dbClient
      .from('invitations')
      .select('id, slug, nama_wanita, nama_pria, theme, tier, foto_sampul, portfolio_consent, testimonial_text, testimonial_rating, updated_at')
      .eq('status', 'published')
      .eq('show_in_portfolio', true)
      .in('portfolio_consent', ['card_only', 'with_link'])
      .order('updated_at', { ascending: false })
      .limit(18);

    if (error) {
      if (isMissingOptionalColumnError(error)) return [];
      console.error('Error getPublishedPortfolio:', error);
      return [];
    }

    return (data || [])
      .filter((row) => !isDemoInvitation(row))
      .slice(0, 9)
      .map((row) => ({
        ...row,
        slug: row.portfolio_consent === 'with_link' ? row.slug : null,
      }));
  } catch {
    return [];
  }
}

export async function getPortfolioAdminData() {
  await requireAdminPage();
  const { data, error } = await dbClient
    .from('invitations')
    .select('id, slug, nama_wanita, nama_pria, theme, tier, foto_sampul, status, portfolio_consent, show_in_portfolio, testimonial_text, testimonial_rating, created_at')
    .eq('status', 'published')
    .order('created_at', { ascending: false })
    .limit(100);

  if (error) {
    if (isMissingOptionalColumnError(error)) {
      return { items: [], missingColumns: true };
    }
    console.error('Error getPortfolioAdminData:', error);
    return { items: [], missingColumns: false };
  }

  return {
    items: (data || []).filter((row) => !isDemoInvitation(row)),
    missingColumns: false,
  };
}

export async function updatePortfolioSettings(id, payload = {}) {
  try {
    await requireAdmin();
    const safeConsent = sanitizePortfolioConsent(payload.portfolioConsent);
    const safeText = sanitizeTestimonialText(payload.testimonialText);
    const safeRating = sanitizeTestimonialRating(payload.testimonialRating);
    const safeShow = safeConsent === 'none' ? false : Boolean(payload.showInPortfolio);

    const { error } = await dbClient
      .from('invitations')
      .update({
        portfolio_consent: safeConsent,
        show_in_portfolio: safeShow,
        testimonial_text: safeText,
        testimonial_rating: safeRating,
      })
      .eq('id', id);

    if (error) {
      if (isMissingOptionalColumnError(error)) {
        return {
          success: false,
          error: 'Kolom portofolio belum ada di Supabase. Jalankan skrip SQL tambahan terlebih dahulu.',
        };
      }
      return { success: false, error: error.message || 'Gagal menyimpan pengaturan portofolio.' };
    }

    revalidatePath('/');
    revalidatePath('/dashboard/portfolio');
    return { success: true };
  } catch (err) {
    return {
      success: false,
      error: err?.message || 'Gagal memproses permintaan penyimpanan portofolio.',
    };
  }
}