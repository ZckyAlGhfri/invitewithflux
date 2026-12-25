// src/lib/supabase.js
import { createClient } from '@supabase/supabase-js';
import { THEME_CATALOG } from '@/lib/tierConfig';

function cleanEnvValue(raw) {
  if (!raw || typeof raw !== 'string') return '';
  return raw.trim().replace(/^["']|["']$/g, '').trim();
}

function normalizeSupabaseUrl(raw) {
  const cleaned = cleanEnvValue(raw);
  if (!cleaned) return '';
  try {
    const parsed = new URL(cleaned);
    if (parsed.hostname === 'supabase.com') {
      const match = parsed.pathname.match(/\/project\/([a-z0-9]+)/i);
      if (match?.[1]) {
        return `https://${match[1]}.supabase.co`;
      }
    }
    return parsed.origin;
  } catch {
    return cleaned.replace(/\/+$/, '');
  }
}

const supabaseUrl = normalizeSupabaseUrl(process.env.NEXT_PUBLIC_SUPABASE_URL);
const supabaseAnonKey = cleanEnvValue(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
const supabaseServiceKey = cleanEnvValue(process.env.SUPABASE_SERVICE_ROLE_KEY);

const hasSupabasePublic = Boolean(supabaseUrl && supabaseAnonKey);

export const DEMO_VIDEO_URL = 'https://youtu.be/UAS_I8IrFyg';
export const DEMO_MAP_LINK = 'https://maps.google.com/?q=-6.2607,106.8142';

export const DEMO_QRIS_DATA_URI =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240">
      <rect width="240" height="240" rx="16" fill="#FFFFFF"/>
      <rect x="10" y="10" width="220" height="220" rx="10" fill="none" stroke="#1E293B" stroke-width="2" stroke-opacity="0.14"/>
      <text x="120" y="34" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" font-weight="700" letter-spacing="3" fill="#0F172A">QRIS</text>
      <text x="120" y="47" text-anchor="middle" font-family="Arial,sans-serif" font-size="7" letter-spacing="1.5" fill="#64748B">CONTOH KODE DEMO</text>
      <g fill="#0F172A">
        <rect x="34" y="60" width="44" height="44" rx="4"/><rect x="41" y="67" width="30" height="30" rx="2" fill="#FFF"/><rect x="48" y="74" width="16" height="16" rx="1"/>
        <rect x="162" y="60" width="44" height="44" rx="4"/><rect x="169" y="67" width="30" height="30" rx="2" fill="#FFF"/><rect x="176" y="74" width="16" height="16" rx="1"/>
        <rect x="34" y="160" width="44" height="44" rx="4"/><rect x="41" y="167" width="30" height="30" rx="2" fill="#FFF"/><rect x="48" y="174" width="16" height="16" rx="1"/>
        <rect x="92" y="62" width="10" height="10"/><rect x="110" y="62" width="10" height="10"/><rect x="128" y="62" width="10" height="10"/><rect x="144" y="62" width="10" height="10"/>
        <rect x="92" y="78" width="10" height="10"/><rect x="118" y="78" width="18" height="10"/><rect x="144" y="78" width="10" height="10"/>
        <rect x="92" y="96" width="18" height="10"/><rect x="120" y="96" width="10" height="10"/><rect x="138" y="96" width="16" height="10"/>
        <rect x="34" y="114" width="12" height="12"/><rect x="54" y="114" width="18" height="12"/><rect x="80" y="114" width="12" height="12"/>
        <rect x="102" y="114" width="36" height="36" rx="5" fill="#F8FAFC" stroke="#0F172A" stroke-width="2"/>
        <text x="120" y="136" text-anchor="middle" font-family="Georgia,serif" font-size="11" font-weight="700" fill="#B45309">FW</text>
        <rect x="148" y="114" width="12" height="12"/><rect x="168" y="114" width="18" height="12"/><rect x="194" y="114" width="12" height="12"/>
        <rect x="34" y="136" width="22" height="12"/><rect x="64" y="136" width="28" height="12"/>
        <rect x="148" y="136" width="22" height="12"/><rect x="180" y="136" width="26" height="12"/>
        <rect x="92" y="162" width="14" height="10"/><rect x="114" y="162" width="10" height="10"/><rect x="134" y="162" width="20" height="10"/><rect x="164" y="162" width="12" height="10"/><rect x="184" y="162" width="22" height="10"/>
        <rect x="92" y="178" width="10" height="12"/><rect x="110" y="178" width="26" height="12"/><rect x="144" y="178" width="12" height="12"/><rect x="164" y="178" width="20" height="12"/><rect x="194" y="178" width="12" height="12"/>
        <rect x="92" y="196" width="22" height="10"/><rect x="122" y="196" width="14" height="10"/><rect x="144" y="196" width="26" height="10"/><rect x="178" y="196" width="28" height="10"/>
      </g>
    </svg>`
  );

const DEMO_GALLERY_POOL = [
  'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=900',
  'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=900',
  'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=900',
  'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=900',
  'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=900',
  'https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=900',
  'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=900',
  'https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=900',
  'https://images.unsplash.com/photo-1529634806980-85c3dd6d34ac?q=80&w=900',
  'https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=900',
  'https://images.unsplash.com/photo-1537633552985-df8429e8048b?q=80&w=900',
  'https://images.unsplash.com/photo-1591604466107-ec97de577aff?q=80&w=900',
];

function makeDemoGalleries(invitationId, startOffset = 0) {
  return Array.from({ length: 12 }, (_, idx) => ({
    id: `${invitationId}-g-${idx + 1}`,
    invitation_id: invitationId,
    image_url: DEMO_GALLERY_POOL[(idx + startOffset) % DEMO_GALLERY_POOL.length],
    position: idx,
  }));
}

function makeDemoBanks(invitationId, brideName, groomName, seed = 1000) {
  const s = (n) => String(seed + n);
  return [
    { id: `${invitationId}-b-1`, invitation_id: invitationId, bank_name: 'BCA', account_number: `882019${s(11)}`, account_name: brideName },
    { id: `${invitationId}-b-2`, invitation_id: invitationId, bank_name: 'Mandiri', account_number: `124009876${s(22)}`, account_name: groomName },
    { id: `${invitationId}-b-3`, invitation_id: invitationId, bank_name: 'BNI', account_number: `044812${s(33)}`, account_name: brideName },
    { id: `${invitationId}-b-4`, invitation_id: invitationId, bank_name: 'BRI', account_number: `03410100${s(44)}503`, account_name: groomName },
    { id: `${invitationId}-b-5`, invitation_id: invitationId, bank_name: 'BSI', account_number: `719283${s(55)}`, account_name: brideName },
    { id: `${invitationId}-b-6`, invitation_id: invitationId, bank_name: 'CIMB Niaga', account_number: `705819${s(66)}`, account_name: groomName },
    { id: `${invitationId}-b-7`, invitation_id: invitationId, bank_name: 'Bank Permata', account_number: `412890${s(77)}`, account_name: brideName },
    { id: `${invitationId}-b-8`, invitation_id: invitationId, bank_name: 'GoPay', account_number: `08123456${s(88)}`, account_name: brideName },
    { id: `${invitationId}-b-9`, invitation_id: invitationId, bank_name: 'OVO', account_number: `08571122${s(99)}`, account_name: groomName },
    { id: `${invitationId}-b-10`, invitation_id: invitationId, bank_name: 'DANA', account_number: `08139988${s(10)}`, account_name: brideName },
  ];
}

function createInitialMockStore() {
  const now = new Date().toISOString();
  const futureDate = new Date(Date.now() + 45 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
  const expiresOneYear = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString();

  return {
    invitations: [
      {
        id: 'demo-luxury-id',
        slug: 'demo-luxury',
        order_code: 'FLX-DEMO-001',
        status: 'published',
        tier: 'exclusive',
        theme: 'luxury',
        theme_color: 'gold',
        is_locked: false,
        onboard_token: null,
        edit_token: 'demo-edit-luxury',
        expires_at: expiresOneYear,
        nama_wanita: 'Sarah',
        nama_lengkap_wanita: 'Sarah Anderson, S.E.',
        nama_ayah_wanita: 'Hendra Anderson',
        nama_ibu_wanita: 'Ratna Wijaya',
        foto_wanita: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600',
        nama_pria: 'Naufal',
        nama_lengkap_pria: 'Naufal Farrel, S.T.',
        nama_ayah_pria: 'Budi Pratama',
        nama_ibu_pria: 'Siti Aminah',
        foto_pria: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600',
        foto_sampul: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200',
        tanggal_akad: futureDate,
        waktu_akad: '08:00',
        tempat_akad: 'Masjid Agung Al-Azhar, Jakarta Selatan',
        map_link_akad: 'https://maps.google.com',
        tanggal_resepsi: futureDate,
        waktu_resepsi: '11:00',
        tempat_resepsi: 'Grand Ballroom Kempinski, Jakarta Pusat',
        map_link_resepsi: 'https://maps.google.com',
        alamat_kado_fisik: 'Jl. Kemang Raya No. 88, Jakarta Selatan 12730',
        qris_url: DEMO_QRIS_DATA_URI,
        music_url: '/music/DieWithASmile.mp3',
        video_prewedding: DEMO_VIDEO_URL,
        quotes: 'Cinta tidak berupa tatapan satu sama lain, tetapi memandang ke luar bersama ke arah yang sama.',
        house_rules: JSON.stringify([
          { icon: 'clock', text: 'Mohon hadir 15 menit sebelum acara dimulai' },
          { icon: 'dress', text: 'Dress code: Formal / Batik Elegan' },
          { icon: 'camera', text: 'Abadikan momen dengan tagar #SarahNaufal' },
          { icon: 'phone', text: 'Mohon atur ponsel ke mode hening saat akad' },
          { icon: 'heart', text: 'Doa restu Anda merupakan kado terindah' },
          { icon: 'users', text: 'Konfirmasi kehadiran melalui kolom RSVP di bawah' }
        ]),
        love_story: JSON.stringify([
          { year: '2020', title: 'Pertama Bertemu', text: 'Dipertemukan dalam sebuah proyek kolaborasi di Jakarta Selatan.' },
          { year: '2021', title: 'Menjadi Sahabat', text: 'Berbagai diskusi ringan berkembang menjadi rasa saling percaya.' },
          { year: '2022', title: 'Komitmen Bersama', text: 'Memutuskan untuk melangkah serius dengan restu kedua pihak.' },
          { year: '2024', title: 'Pertunangan', text: 'Keluarga besar bertemu dalam suasana hangat dan penuh syukur.' },
          { year: '2026', title: 'Hari Bahagia', text: 'Mengikat janji suci pernikahan untuk menua bersama.' }
        ]),
        created_at: now,
        updated_at: now,
      },
      {
        id: 'demo-classic-id',
        slug: 'demo-classic',
        order_code: 'FLX-DEMO-002',
        status: 'published',
        tier: 'exclusive',
        theme: 'classic',
        theme_color: 'emerald',
        is_locked: false,
        onboard_token: null,
        edit_token: 'demo-edit-classic',
        expires_at: expiresOneYear,
        nama_wanita: 'Ayu',
        nama_lengkap_wanita: 'Ayu Lestari, S.Ked.',
        nama_ayah_wanita: 'Raden Suryo',
        nama_ibu_wanita: 'Dewi Kartika',
        foto_wanita: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=600',
        nama_pria: 'Bagas',
        nama_lengkap_pria: 'Bagas Prasetyo, M.B.A.',
        nama_ayah_pria: 'Haryanto Kusuma',
        nama_ibu_pria: 'Endang Sri',
        foto_pria: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600',
        foto_sampul: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1200',
        tanggal_akad: futureDate,
        waktu_akad: '09:00',
        tempat_akad: 'Pendopo Agung Royal Ambarrukmo, Yogyakarta',
        map_link_akad: 'https://maps.google.com',
        tanggal_resepsi: futureDate,
        waktu_resepsi: '12:00',
        tempat_resepsi: 'Kasultanan Ballroom, Yogyakarta',
        map_link_resepsi: 'https://maps.google.com',
        alamat_kado_fisik: 'Jl. Malioboro No. 45, Yogyakarta 55271',
        qris_url: DEMO_QRIS_DATA_URI,
        music_url: '/music/AThousandYears.mp3',
        video_prewedding: DEMO_VIDEO_URL,
        quotes: 'Di antara tanda-tanda kebesaran-Nya ialah Dia menciptakan pasangan-pasangan untukmu agar kamu merasa tenteram kepadanya. (QS. Ar-Rum: 21)',
        house_rules: JSON.stringify([
          { icon: 'clock', text: 'Acara dimulai tepat waktu pukul 09.00 WIB' },
          { icon: 'dress', text: 'Busana: Kebaya / Batik Tradisional Elegan' },
          { icon: 'camera', text: 'Mohon tidak menghalangi jalur fotografer saat akad' },
          { icon: 'phone', text: 'Atur ponsel dalam mode getar selama prosesi' },
          { icon: 'heart', text: 'Kehadiran dan doa restu Anda amat berarti' },
          { icon: 'users', text: 'Silakan mengisi buku tamu digital sebelum hadir' }
        ]),
        love_story: JSON.stringify([
          { year: '2019', title: 'Kampus Biru', text: 'Kisah bermula dari pertemuan singkat di perpustakaan kampus.' },
          { year: '2021', title: 'Wisuda Bersama', text: 'Saling mendampingi hingga menyelesaikan masa studi dengan bangga.' },
          { year: '2023', title: 'Menata Karier', text: 'Menjalani hari-hari dewasa sambil terus menjaga komunikasi.' },
          { year: '2025', title: 'Restu Orang Tua', text: 'Dua keluarga bersatu merestui niat suci kami.' },
          { year: '2026', title: 'Akad & Resepsi', text: 'Memulai lembaran baru sebagai keluarga yang sakinah.' }
        ]),
        created_at: now,
        updated_at: now,
      },
      {
        id: 'demo-botanical-id',
        slug: 'demo-botanical',
        order_code: 'FLX-DEMO-003',
        status: 'published',
        tier: 'exclusive',
        theme: 'botanical',
        theme_color: 'sage',
        is_locked: false,
        onboard_token: null,
        edit_token: 'demo-edit-botanical',
        expires_at: expiresOneYear,
        nama_wanita: 'Nadia',
        nama_lengkap_wanita: 'Nadia Larasati, S.Ars.',
        nama_ayah_wanita: 'Agus Salim',
        nama_ibu_wanita: 'Maya Sari',
        foto_wanita: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=600',
        nama_pria: 'Dimas',
        nama_lengkap_pria: 'Dimas Anggara, S.T.',
        nama_ayah_pria: 'Taufik Hidayat',
        nama_ibu_pria: 'Lestari Putri',
        foto_pria: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=600',
        foto_sampul: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=1200',
        tanggal_akad: futureDate,
        waktu_akad: '09:30',
        tempat_akad: 'Taman Botani, Bogor',
        map_link_akad: 'https://maps.google.com',
        tanggal_resepsi: futureDate,
        waktu_resepsi: '12:30',
        tempat_resepsi: 'Glasshouse Conservatory, Sentul',
        map_link_resepsi: 'https://maps.google.com',
        alamat_kado_fisik: 'Jl. Padjajaran Indah No. 17, Bogor 16143',
        qris_url: DEMO_QRIS_DATA_URI,
        music_url: '/music/LaguPernikahanKita.mp3',
        video_prewedding: DEMO_VIDEO_URL,
        quotes: 'Seperti akar yang saling menguatkan dalam diam, cinta tumbuh menjadi rumah yang teduh.',
        house_rules: JSON.stringify([
          { icon: 'dress', text: 'Garden Attire: Sage, Cream, atau Earth Tones' },
          { icon: 'clock', text: 'Pintu taman dibuka 20 menit sebelum akad' },
          { icon: 'camera', text: 'Bagikan momen dengan tagar #NadiaDimas' },
          { icon: 'phone', text: 'Mode hening selama pembacaan janji suci' },
          { icon: 'heart', text: 'Alas kaki nyaman disarankan untuk area taman' },
          { icon: 'users', text: 'Mohon konfirmasi kehadiran melalui RSVP' }
        ]),
        love_story: JSON.stringify([
          { year: '2020', title: 'Pameran Arsitektur', text: 'Bertemu saat mendiskusikan desain ruang terbuka hijau.' },
          { year: '2022', title: 'Proyek Taman Kota', text: 'Bekerja bersama merancang ruang publik di Bogor.' },
          { year: '2023', title: 'Hujan Pertama', text: 'Menyadari bahwa kenyamanan terbesar adalah pulang ke satu sama lain.' },
          { year: '2025', title: 'Lamaran Hangat', text: 'Berjanji untuk tumbuh bersama di setiap musim.' },
          { year: '2026', title: 'Awal Rumah Baru', text: 'Menyambut babak baru bersama seluruh keluarga tercinta.' }
        ]),
        created_at: now,
        updated_at: now,
      },
      {
        id: 'demo-modern-id',
        slug: 'demo-modern',
        status: 'published',
        order_code: 'FLX-DEMO-004',
        tier: 'exclusive',
        theme: 'modern',
        theme_color: 'amber',
        is_locked: false,
        onboard_token: null,
        edit_token: 'demo-edit-modern',
        expires_at: expiresOneYear,
        nama_wanita: 'Clara',
        nama_lengkap_wanita: 'Clara Wijaya, B.Des.',
        nama_ayah_wanita: 'Anton Wijaya',
        nama_ibu_wanita: 'Linda Tan',
        foto_wanita: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=600',
        nama_pria: 'Kevin',
        nama_lengkap_pria: 'Kevin Hartono, S.Kom.',
        nama_ayah_pria: 'David Hartono',
        nama_ibu_pria: 'Mei Ling',
        foto_pria: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=600',
        foto_sampul: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=1200',
        tanggal_akad: futureDate,
        waktu_akad: '15:00',
        tempat_akad: 'Glass House Courtyard, Bali',
        map_link_akad: 'https://maps.google.com',
        tanggal_resepsi: futureDate,
        waktu_resepsi: '18:30',
        tempat_resepsi: 'Cliffside Sunset Pavilion, Uluwatu, Bali',
        map_link_resepsi: 'https://maps.google.com',
        alamat_kado_fisik: 'Jl. Pantai Indah No. 12, Jakarta Utara 14450',
        qris_url: DEMO_QRIS_DATA_URI,
        music_url: '/music/UntilIFoundYou.mp3',
        video_prewedding: DEMO_VIDEO_URL,
        quotes: 'Dua jiwa namun satu pikiran, dua hati namun satu detak.',
        house_rules: JSON.stringify([
          { icon: 'dress', text: 'Cocktail Attire / Warm Earth Tones' },
          { icon: 'phone', text: 'Unplugged ceremony during vows' },
          { icon: 'clock', text: 'Arrival & welcome drink at 14.30 WIB' },
          { icon: 'camera', text: 'Share your candid shots with #ClaraKevin' },
          { icon: 'heart', text: 'Your presence is the greatest gift of all' },
          { icon: 'users', text: 'Kindly RSVP before the reception date' }
        ]),
        love_story: JSON.stringify([
          { year: '2021', title: 'First Coffee', text: 'Met at a specialty coffee shop in Senopati on a rainy afternoon.' },
          { year: '2022', title: 'City Lights', text: 'Weekend art gallery visits and late-night architectural walks.' },
          { year: '2023', title: 'First Journey', text: 'Traveled across Kyoto together and learned the art of slowing down.' },
          { year: '2025', title: 'She Said Yes', text: 'Proposed under the golden sunset sky in Uluwatu, Bali.' },
          { year: '2026', title: 'Forever Begins', text: 'Celebrating our vows with family and closest friends.' }
        ]),
        created_at: now,
        updated_at: now,
      },
      {
        id: 'demo-heritage-id',
        slug: 'demo-heritage',
        order_code: 'FLX-DEMO-005',
        status: 'published',
        tier: 'exclusive',
        theme: 'heritage',
        theme_color: 'teak',
        is_locked: false,
        onboard_token: null,
        edit_token: 'demo-edit-heritage',
        expires_at: expiresOneYear,
        nama_wanita: 'Sekar',
        nama_lengkap_wanita: 'Sekar Arum Kusuma, S.Sos.',
        nama_ayah_wanita: 'K.R.T. Prawiro',
        nama_ibu_wanita: 'R.Ay. Sekarwangi',
        foto_wanita: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=600',
        nama_pria: 'Prabowo',
        nama_lengkap_pria: 'Arya Prabowo, M.H.',
        nama_ayah_pria: 'Ir. Gunawan Santoso',
        nama_ibu_pria: 'Sri Rahayu',
        foto_pria: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=600',
        foto_sampul: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=1200',
        tanggal_akad: futureDate,
        waktu_akad: '08:30',
        tempat_akad: 'Dalem Pujokusuman, Yogyakarta',
        map_link_akad: 'https://maps.google.com',
        tanggal_resepsi: futureDate,
        waktu_resepsi: '11:30',
        tempat_resepsi: 'Pendopo Sasono Utomo, Solo',
        map_link_resepsi: 'https://maps.google.com',
        alamat_kado_fisik: 'Jl. Diponegoro No. 21, Surakarta 57131',
        qris_url: DEMO_QRIS_DATA_URI,
        music_url: '/music/chrisye-untukmu.mp3',
        video_prewedding: DEMO_VIDEO_URL,
        quotes: 'Tresno jalaran soko kulino, mugi tansah pinaringan berkah lan katentreman.',
        house_rules: JSON.stringify([
          { icon: 'dress', text: 'Busana Adat / Batik Tulis / Kebaya' },
          { icon: 'clock', text: 'Prosesi Panggih dimulai pukul 09.30 WIB' },
          { icon: 'phone', text: 'Mohon menjaga kekhidmatan selama prosesi adat' },
          { icon: 'camera', text: 'Tagar resmi acara #SekarAryaHeritage' },
          { icon: 'heart', text: 'Doa pangestu Bapak/Ibu sungguh kami harapkan' },
          { icon: 'users', text: 'Konfirmasi rawuh melalui buku tamu digital' }
        ]),
        love_story: JSON.stringify([
          { year: '2019', title: 'Pertemuan Pertama', text: 'Berkenalan dalam acara pelestarian budaya di Surakarta.' },
          { year: '2021', title: 'Jarak & Doa', text: 'Menjalin hubungan jarak jauh Jakarta dan Yogyakarta dengan penuh kesabaran.' },
          { year: '2023', title: 'Silaturahmi Keluarga', text: 'Saling mengenal tradisi dan hangatnya dua keluarga besar.' },
          { year: '2025', title: 'Srah-Srahan', text: 'Keluarga besar berkumpul mengikat janji suci adat Jawa.' },
          { year: '2026', title: 'Pawiwahan Agung', text: 'Memulai kehidupan rumah tangga yang tenteram dan berkah.' }
        ]),
        created_at: now,
        updated_at: now,
      },
      {
        id: 'demo-celestial-id',
        slug: 'demo-celestial',
        order_code: 'FLX-DEMO-006',
        status: 'published',
        tier: 'exclusive',
        theme: 'celestial',
        theme_color: 'pearl',
        is_locked: false,
        onboard_token: null,
        edit_token: 'demo-edit-celestial',
        expires_at: expiresOneYear,
        nama_wanita: 'Aurelia',
        nama_lengkap_wanita: 'Aurelia Kirana Putri, S.Psi.',
        nama_ayah_wanita: 'Hendra Wijaya',
        nama_ibu_wanita: 'Sinta Dewi',
        foto_wanita: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=600',
        nama_pria: 'Julian',
        nama_lengkap_pria: 'Julian Mahendra, B.Sc.',
        nama_ayah_pria: 'Budi Mahendra',
        nama_ibu_pria: 'Ratna Sari',
        foto_pria: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600',
        foto_sampul: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=1200',
        tanggal_akad: futureDate,
        waktu_akad: '10:00',
        tempat_akad: 'White Chapel Pavilion, Ubud, Bali',
        map_link_akad: 'https://maps.google.com',
        tanggal_resepsi: futureDate,
        waktu_resepsi: '17:00',
        tempat_resepsi: 'Skyline Glass Terrace, Ubud, Bali',
        map_link_resepsi: 'https://maps.google.com',
        alamat_kado_fisik: 'Jl. Dharmawangsa Raya No. 8, Jakarta Selatan',
        qris_url: DEMO_QRIS_DATA_URI,
        music_url: '/music/AThousandYears.mp3',
        video_prewedding: DEMO_VIDEO_URL,
        quotes: 'Di bawah langit yang sama, dua cahaya lembut menemukan rumahnya satu sama lain.',
        house_rules: JSON.stringify([
          { icon: 'dress', text: 'Soft Pastel, Pearl Ivory, atau Champagne' },
          { icon: 'clock', text: 'Registrasi tamu dibuka pukul 09.30 WIB' },
          { icon: 'camera', text: 'Abadikan momen dengan tagar #AureliaJulian' },
          { icon: 'heart', text: 'Doa restu Anda adalah kado terindah' },
          { icon: 'phone', text: 'Mohon atur ponsel ke mode hening saat janji suci' },
          { icon: 'users', text: 'Konfirmasi kehadiran Anda pada formulir RSVP' }
        ]),
        love_story: JSON.stringify([
          { year: '2020', title: 'Senja Pertama', text: 'Berkenalan di pameran seni kontemporer saat hujan reda.' },
          { year: '2022', title: 'Langkah Searah', text: 'Belajar saling memahami dan mendukung impian masing-masing.' },
          { year: '2023', title: 'Menata Harapan', text: 'Merencanakan masa depan dengan sederhana namun penuh makna.' },
          { year: '2025', title: 'Janji Mutiara', text: 'Mengikat komitmen di hadapan kedua keluarga tercinta.' },
          { year: '2026', title: 'Hari Penyatuan', text: 'Merayakan cinta lembut yang menjadi rumah selamanya.' }
        ]),
        created_at: now,
        updated_at: now,
      },
      {
        id: 'demo-velvet-id',
        slug: 'demo-velvet',
        order_code: 'FLX-DEMO-007',
        status: 'published',
        tier: 'exclusive',
        theme: 'velvet',
        theme_color: 'obsidian',
        is_locked: false,
        onboard_token: null,
        edit_token: 'demo-edit-velvet',
        expires_at: expiresOneYear,
        nama_wanita: 'Bianca',
        nama_lengkap_wanita: 'Bianca Natalia, M.Arch.',
        nama_ayah_wanita: 'Surya Pratama',
        nama_ibu_wanita: 'Melati Kusuma',
        foto_wanita: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600',
        nama_pria: 'Adrian',
        nama_lengkap_pria: 'Adrian Darmawan, MBA',
        nama_ayah_pria: 'Wijaya Darmawan',
        nama_ibu_pria: 'Hana Sutanto',
        foto_pria: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600',
        foto_sampul: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=1200',
        tanggal_akad: futureDate,
        waktu_akad: '16:00',
        tempat_akad: 'Grand Ballroom Hotel Mulia, Jakarta',
        map_link_akad: 'https://maps.google.com',
        tanggal_resepsi: futureDate,
        waktu_resepsi: '19:00',
        tempat_resepsi: 'Crystal Gala Hall, Senayan, Jakarta',
        map_link_resepsi: 'https://maps.google.com',
        alamat_kado_fisik: 'Tower Residence Lt. 18, SCBD, Jakarta Selatan',
        qris_url: DEMO_QRIS_DATA_URI,
        music_url: '/music/DieWithASmile.mp3',
        video_prewedding: DEMO_VIDEO_URL,
        quotes: 'Cinta sejati tidak pernah terburu-buru; ia tenang, dalam, dan abadi seperti malam berbintang.',
        house_rules: JSON.stringify([
          { icon: 'dress', text: 'Black Tie / Evening Gown / Dark Velvet' },
          { icon: 'clock', text: 'Gala dinner dimulai tepat pukul 19.00 WIB' },
          { icon: 'phone', text: 'Mohon atur ponsel ke mode hening saat prosesi' },
          { icon: 'heart', text: 'Kehadiran Anda merupakan kehormatan terbesar' },
          { icon: 'camera', text: 'Gunakan tagar #BiancaAdrianGala saat berbagi foto' },
          { icon: 'users', text: 'Harap konfirmasi kursi Anda pada menu RSVP' }
        ]),
        love_story: JSON.stringify([
          { year: '2020', title: 'Malam Pertama di Jakarta', text: 'Dipertemukan dalam jamuan amal tahunan di kawasan Senayan.' },
          { year: '2021', title: 'Percakapan Panjang', text: 'Berjam-jam berbagi cerita tentang arsitektur dan musik klasik.' },
          { year: '2023', title: 'Satu Arah', text: 'Memutuskan merencanakan masa depan bersama di tengah kesibukan.' },
          { year: '2025', title: 'Lamaran Malam', text: 'Mengikat janji suci di bawah cahaya lilin dan restu keluarga.' },
          { year: '2026', title: 'Gala Pernikahan', text: 'Mengundang kerabat terdekat merayakan malam penuh keanggunan.' }
        ]),
        created_at: now,
        updated_at: now,
      },
      {
        id: 'demo-paper-id',
        slug: 'demo-paper',
        order_code: 'FLX-DEMO-008',
        status: 'published',
        tier: 'basic',
        theme: 'paper',
        theme_color: 'inkblue',
        is_locked: false,
        onboard_token: null,
        edit_token: 'demo-edit-paper',
        expires_at: expiresOneYear,
        nama_wanita: 'Nisa',
        nama_lengkap_wanita: 'Nisa Larasati, S.Ds.',
        nama_ayah_wanita: 'Bambang Sutrisno',
        nama_ibu_wanita: 'Rini Handayani',
        foto_wanita: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=600',
        nama_pria: 'Ardi',
        nama_lengkap_pria: 'Ardiansyah Putra, S.T.',
        nama_ayah_pria: 'Haryono Putra',
        nama_ibu_pria: 'Dewi Anggraini',
        foto_pria: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600',
        foto_sampul: '/assets/images/themes/paper-minimal.jpg',
        tanggal_akad: futureDate,
        waktu_akad: '09:00',
        tempat_akad: 'Rumah Kaca Botanical, Bandung',
        map_link_akad: 'https://maps.google.com',
        tanggal_resepsi: futureDate,
        waktu_resepsi: '11:30',
        tempat_resepsi: 'Paviliun Putih Dago, Bandung',
        map_link_resepsi: 'https://maps.google.com',
        alamat_kado_fisik: 'Jl. Setiabudi No. 45, Bandung',
        qris_url: DEMO_QRIS_DATA_URI,
        music_url: '/music/AThousandYears.mp3',
        video_prewedding: DEMO_VIDEO_URL,
        quotes: 'Kesederhanaan adalah bentuk tertinggi dari ketenangan dan keabadian sebuah janji.',
        house_rules: JSON.stringify([
          { icon: 'dress', text: 'Warm Neutral, Ivory, atau Linen' },
          { icon: 'clock', text: 'Mohon hadir 15 menit sebelum akad dimulai' },
          { icon: 'heart', text: 'Doa restu Anda adalah hadiah terindah bagi kami' },
        ]),
        love_story: JSON.stringify([
          { year: '2021', title: 'Pertemuan Sederhana', text: 'Berkenalan di pameran buku dan desain di Bandung.' },
          { year: '2023', title: 'Langkah Bersama', text: 'Belajar saling mendukung dalam suka dan duka.' },
          { year: '2026', title: 'Akad & Janji', text: 'Menyatukan niat baik di hadapan kedua keluarga.' },
        ]),
        created_at: now,
        updated_at: now,
      },
      {
        id: 'demo-coastal-id',
        slug: 'demo-coastal',
        order_code: 'FLX-DEMO-009',
        status: 'published',
        tier: 'premium',
        theme: 'coastal',
        theme_color: 'aegean',
        is_locked: false,
        onboard_token: null,
        edit_token: 'demo-edit-coastal',
        expires_at: expiresOneYear,
        nama_wanita: 'Elena',
        nama_lengkap_wanita: 'Elena Kirana, S.E.',
        nama_ayah_wanita: 'Hendrawan Kusuma',
        nama_ibu_wanita: 'Maya Puspita',
        foto_wanita: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600',
        nama_pria: 'Raka',
        nama_lengkap_pria: 'Raka Mahendra, S.Kom.',
        nama_ayah_pria: 'Surya Mahendra',
        nama_ibu_pria: 'Linda Wijaya',
        foto_pria: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600',
        foto_sampul: '/assets/images/themes/coastal-linen.jpg',
        tanggal_akad: futureDate,
        waktu_akad: '15:30',
        tempat_akad: 'Teras Cliffside Uluwatu, Bali',
        map_link_akad: 'https://maps.google.com',
        tanggal_resepsi: futureDate,
        waktu_resepsi: '18:00',
        tempat_resepsi: 'Blue Horizon Villa, Uluwatu, Bali',
        map_link_resepsi: 'https://maps.google.com',
        alamat_kado_fisik: 'Jl. Sunset Road No. 18, Kuta, Bali',
        qris_url: DEMO_QRIS_DATA_URI,
        music_url: '/music/UntilIFoundYou.mp3',
        video_prewedding: DEMO_VIDEO_URL,
        quotes: 'Seperti ombak yang selalu kembali ke tepi, hati kami selalu menemukan jalannya pulang.',
        house_rules: JSON.stringify([
          { icon: 'dress', text: 'Coastal Linen, White, atau Soft Blue' },
          { icon: 'clock', text: 'Sunset toast dimulai pukul 17.30 WITA' },
          { icon: 'camera', text: 'Bagikan momen dengan tagar #ElenaRakaByTheSea' },
          { icon: 'heart', text: 'Kehadiran Anda melengkapi senja indah kami' },
        ]),
        love_story: JSON.stringify([
          { year: '2020', title: 'Liburan Musim Panas', text: 'Tak sengaja bertemu di tepi pantai selatan saat senja.' },
          { year: '2022', title: 'Satu Ritme', text: 'Menemukan kehangatan dan tawa di setiap perjalanan kecil.' },
          { year: '2025', title: 'Lamaran Tepi Laut', text: 'Berjanji melangkah bersama di bawah langit biru.' },
        ]),
        created_at: now,
        updated_at: now,
      },
      {
        id: 'demo-deco-id',
        slug: 'demo-deco',
        order_code: 'FLX-DEMO-010',
        status: 'published',
        tier: 'exclusive',
        theme: 'deco',
        theme_color: 'alabaster',
        is_locked: false,
        onboard_token: null,
        edit_token: 'demo-edit-deco',
        expires_at: expiresOneYear,
        nama_wanita: 'Claire',
        nama_lengkap_wanita: 'Claire Antoinette, M.Sc.',
        nama_ayah_wanita: 'Gunawan Salim',
        nama_ibu_wanita: 'Evelyn Santoso',
        foto_wanita: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=600',
        nama_pria: 'Damian',
        nama_lengkap_pria: 'Damian Prasetyo, MBA',
        nama_ayah_pria: 'Prasetyo Wibowo',
        nama_ibu_pria: 'Nadia Hartono',
        foto_pria: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600',
        foto_sampul: '/assets/images/themes/deco-atelier.jpg',
        tanggal_akad: futureDate,
        waktu_akad: '16:30',
        tempat_akad: 'Atelier Ballroom, Menteng, Jakarta',
        map_link_akad: 'https://maps.google.com',
        tanggal_resepsi: futureDate,
        waktu_resepsi: '19:30',
        tempat_resepsi: 'The Gilded Hall, Thamrin, Jakarta',
        map_link_resepsi: 'https://maps.google.com',
        alamat_kado_fisik: 'Jl. Teuku Umar No. 12, Menteng, Jakarta Pusat',
        qris_url: DEMO_QRIS_DATA_URI,
        music_url: '/music/DieWithASmile.mp3',
        video_prewedding: DEMO_VIDEO_URL,
        quotes: 'Di antara gemerlap malam dan janji abadi, dua jiwa merayakan keanggunan yang tak lekang oleh waktu.',
        house_rules: JSON.stringify([
          { icon: 'dress', text: 'Formal Black Tie / Cocktail / Gold & Noir' },
          { icon: 'clock', text: 'Doors open pukul 18.45 WIB untuk jamuan selamat datang' },
          { icon: 'phone', text: 'Mohon atur ponsel ke mode hening selama prosesi' },
          { icon: 'camera', text: 'Gunakan tagar #ClaireDamianAtelier' },
        ]),
        love_story: JSON.stringify([
          { year: '2019', title: 'Malam Jazz di Menteng', text: 'Pertemuan singkat yang membuka percakapan hingga larut.' },
          { year: '2022', title: 'Tumbuh Bersama', text: 'Merangkai mimpi di dua kota hingga akhirnya menetap.' },
          { year: '2025', title: 'Janji Emas', text: 'Mengikat komitmen di hadapan seluruh keluarga.' },
          { year: '2026', title: 'Gala Pernikahan', text: 'Malam perayaan cinta yang penuh cahaya dan doa.' },
        ]),
        created_at: now,
        updated_at: now,
      },
      {
        id: 'demo-serambi-id',
        slug: 'demo-serambi',
        order_code: 'FLX-DEMO-011',
        status: 'published',
        tier: 'basic',
        theme: 'serambi',
        theme_color: 'terracotta',
        is_locked: false,
        onboard_token: null,
        edit_token: 'demo-edit-serambi',
        expires_at: expiresOneYear,
        nama_wanita: 'Salma',
        nama_lengkap_wanita: 'Salma Khairunnisa, S.Ars.',
        nama_ayah_wanita: 'Ahmad Hidayat',
        nama_ibu_wanita: 'Fatimah Zahra',
        foto_wanita: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600',
        nama_pria: 'Farhan',
        nama_lengkap_pria: 'Farhan Alamsyah, S.T.',
        nama_ayah_pria: 'Ridwan Kamiluddin',
        nama_ibu_pria: 'Siti Aisyah',
        foto_pria: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=600',
        foto_sampul: '/assets/images/themes/serambi-courtyard.jpg',
        tanggal_akad: futureDate,
        waktu_akad: '09:00',
        tempat_akad: 'Serambi Taman Terakota, Yogyakarta',
        map_link_akad: 'https://maps.google.com',
        tanggal_resepsi: futureDate,
        waktu_resepsi: '11:30',
        tempat_resepsi: 'Pendopo Senja Asri, Yogyakarta',
        map_link_resepsi: 'https://maps.google.com',
        alamat_kado_fisik: 'Jl. Kaliurang Km 7, Sleman, Yogyakarta',
        qris_url: DEMO_QRIS_DATA_URI,
        music_url: '/music/chrisye-untukmu.mp3',
        video_prewedding: DEMO_VIDEO_URL,
        quotes: 'Di beranda senja yang tenang, dua langkah dipertemukan untuk saling menguatkan dalam doa.',
        house_rules: JSON.stringify([
          { icon: 'dress', text: 'Warm Terracotta, Ivory, atau Earth Tone' },
          { icon: 'clock', text: 'Mohon hadir tepat waktu sebelum prosesi dimulai' },
        ]),
        love_story: JSON.stringify([
          { year: '2022', title: 'Senja Pertama', text: 'Pertemuan hangat di ruang diskusi arsitektur kota.' },
          { year: '2026', title: 'Satu Atap', text: 'Memantapkan langkah menuju akad pernikahan.' },
        ]),
        created_at: now,
        updated_at: now,
      },
      {
        id: 'demo-nabawi-id',
        slug: 'demo-nabawi',
        order_code: 'FLX-DEMO-012',
        status: 'published',
        tier: 'premium',
        theme: 'nabawi',
        theme_color: 'madinah',
        photo_mode: 'no-photo',
        avatar_style: 'islamic',
        salam_pembuka: 'islami',
        is_locked: false,
        onboard_token: null,
        edit_token: 'demo-edit-nabawi',
        expires_at: expiresOneYear,
        nama_wanita: 'Hana',
        nama_lengkap_wanita: 'Hana Azzahra, S.Farm.',
        nama_ayah_wanita: 'H. Yusuf Mansyuruddin',
        nama_ibu_wanita: 'Hj. Khadijah Aminah',
        foto_wanita: '',
        nama_pria: 'Zayd',
        nama_lengkap_pria: 'Zayd Al-Faruq, Lc., M.Ag.',
        nama_ayah_pria: 'H. Ibrahim Hakim',
        nama_ibu_pria: 'Hj. Maryam Salma',
        foto_pria: '',
        foto_sampul: '/assets/images/themes/sakinah-nabawi.jpg',
        tanggal_akad: futureDate,
        waktu_akad: '08:00',
        tempat_akad: 'Masjid Agung Al-Ikhlas, Jakarta Selatan',
        map_link_akad: 'https://maps.google.com',
        tanggal_resepsi: futureDate,
        waktu_resepsi: '11:00',
        tempat_resepsi: 'Aula Sakinah Courtyard, Kebayoran Baru',
        map_link_resepsi: 'https://maps.google.com',
        alamat_kado_fisik: 'Jl. Dharmawangsa IV No. 9, Jakarta Selatan',
        qris_url: DEMO_QRIS_DATA_URI,
        music_url: '/music/LaguPernikahanKita.mp3',
        video_prewedding: DEMO_VIDEO_URL,
        quotes: 'Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan pasangan hidup agar kamu merasa tenteram bersamanya.',
        house_rules: JSON.stringify([
          { icon: 'dress', text: 'Busana Muslim / Muslimah Rapi & Sopan' },
          { icon: 'clock', text: 'Akad nikah dilangsungkan pukul 08.00 WIB' },
          { icon: 'camera', text: 'Jaga kekhidmatan selama ijab qabul berlangsung' },
        ]),
        love_story: JSON.stringify([
          { year: '2024', title: 'Ta’aruf Baik', text: 'Diperkenalkan melalui keluarga dengan niat ibadah.' },
          { year: '2025', title: 'Khitbah', text: 'Menyambut restu kedua orang tua dalam majelis sederhana.' },
          { year: '2026', title: 'Walimatul Ursy', text: 'Menyempurnakan separuh agama dalam ikatan suci.' },
        ]),
        created_at: now,
        updated_at: now,
      },
      {
        id: 'demo-pavilion-id',
        slug: 'demo-pavilion',
        order_code: 'FLX-DEMO-013',
        status: 'published',
        tier: 'premium',
        theme: 'pavilion',
        theme_color: 'glasshouse',
        is_locked: false,
        onboard_token: null,
        edit_token: 'demo-edit-pavilion',
        expires_at: expiresOneYear,
        nama_wanita: 'Keira',
        nama_lengkap_wanita: 'Keira Natalie, S.Ds.',
        nama_ayah_wanita: 'Budiman Tanoto',
        nama_ibu_wanita: 'Clarissa Lim',
        foto_wanita: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=600',
        nama_pria: 'Daniel',
        nama_lengkap_pria: 'Daniel Wijaya, M.Arch.',
        nama_ayah_pria: 'Hendrik Wijaya',
        nama_ibu_pria: 'Lydia Gunawan',
        foto_pria: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600',
        foto_sampul: '/assets/images/themes/botanica-pavilion.jpg',
        tanggal_akad: futureDate,
        waktu_akad: '10:00',
        tempat_akad: 'The Glasshouse Conservatory, Lembang, Bandung',
        map_link_akad: 'https://maps.google.com',
        tanggal_resepsi: futureDate,
        waktu_resepsi: '16:00',
        tempat_resepsi: 'Sakura Garden Pavilion, Bandung',
        map_link_resepsi: 'https://maps.google.com',
        alamat_kado_fisik: 'Jl. Dago Pakar Raya No. 22, Bandung',
        qris_url: DEMO_QRIS_DATA_URI,
        music_url: '/music/UntilIFoundYou.mp3',
        video_prewedding: DEMO_VIDEO_URL,
        quotes: 'Seperti taman kaca yang menjaga setiap kelopak mekar, cinta kita tumbuh tenang sepanjang musim.',
        house_rules: JSON.stringify([
          { icon: 'dress', text: 'Sage Green, Pastel Blossom, atau Soft Ivory' },
          { icon: 'clock', text: 'Garden cocktail dimulai pukul 15.30 WIB' },
        ]),
        love_story: JSON.stringify([
          { year: '2021', title: 'Pameran Kebun Raya', text: 'Berbagi payung di bawah hujan rintik taman botani.' },
          { year: '2024', title: 'Satu Langkah Pasti', text: 'Merencanakan masa depan bersama dengan tenang.' },
        ]),
        created_at: now,
        updated_at: now,
      },
      {
        id: 'demo-mahligai-id',
        slug: 'demo-mahligai',
        order_code: 'FLX-DEMO-014',
        status: 'published',
        tier: 'exclusive',
        theme: 'mahligai',
        theme_color: 'songket-emas',
        salam_pembuka: 'adat',
        is_locked: false,
        onboard_token: null,
        edit_token: 'demo-edit-mahligai',
        expires_at: expiresOneYear,
        nama_wanita: 'Cut Meutia',
        nama_lengkap_wanita: 'Cut Meutia Sari, S.H.',
        nama_ayah_wanita: 'Teuku Iskandar Muda',
        nama_ibu_wanita: 'Pocut Nurhaliza',
        foto_wanita: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=600',
        nama_pria: 'Rizky',
        nama_lengkap_pria: 'Teuku Rizky Al-Fayed, M.B.A.',
        nama_ayah_pria: 'H. Sultan Syahrir',
        nama_ibu_pria: 'Hj. Rosmaida',
        foto_pria: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600',
        foto_sampul: '/assets/images/themes/mahligai-nusantara.jpg',
        tanggal_akad: futureDate,
        waktu_akad: '09:00',
        tempat_akad: 'Balai Agung Mahligai Adat, Banda Aceh',
        map_link_akad: 'https://maps.google.com',
        tanggal_resepsi: futureDate,
        waktu_resepsi: '12:00',
        tempat_resepsi: 'Grand Ballroom Pelaminan Nusantara',
        map_link_resepsi: 'https://maps.google.com',
        alamat_kado_fisik: 'Jl. T. Nyak Arief No. 88, Banda Aceh',
        qris_url: DEMO_QRIS_DATA_URI,
        music_url: '/music/TeruntukMia.mp3',
        video_prewedding: DEMO_VIDEO_URL,
        quotes: 'Adat bersendi syarak, syarak bersendi Kitabullah. Bersama merangkai berkah dalam pelaminan mulia.',
        house_rules: JSON.stringify([
          { icon: 'dress', text: 'Wastra Nusantara / Songket / Formal Gold & Black' },
          { icon: 'clock', text: 'Prosesi Peusijuek dimulai pukul 08.45 WIB' },
          { icon: 'heart', text: 'Doa restu keluarga besar adalah mahkota terindah kami' },
        ]),
        love_story: JSON.stringify([
          { year: '2020', title: 'Pertemuan Keluarga', text: 'Silaturahmi hangat dua keluarga di tanah rencong.' },
          { year: '2023', title: 'Meniti Karier Bersama', text: 'Saling menjaga amanah di perantauan.' },
          { year: '2026', title: 'Pelaminan Agung', text: 'Menyambut hari bahagia dalam balutan adat luhur.' },
        ]),
        created_at: now,
        updated_at: now,
      },
      {
        id: 'demo-dewata-id',
        slug: 'demo-dewata',
        order_code: 'FLX-DEMO-015',
        status: 'published',
        tier: 'exclusive',
        theme: 'dewata',
        theme_color: 'pura-senja',
        salam_pembuka: 'hindu',
        is_locked: false,
        onboard_token: null,
        edit_token: 'demo-edit-dewata',
        expires_at: expiresOneYear,
        nama_wanita: 'Ni Putu',
        nama_lengkap_wanita: 'Ni Putu Indira Maharani, S.Psi.',
        nama_ayah_wanita: 'I Made Wijaya Kusuma',
        nama_ibu_wanita: 'Ni Luh Ayu Kartika',
        foto_wanita: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600',
        nama_pria: 'Bagus',
        nama_lengkap_pria: 'Ida Bagus Mahendra, M.Kom.',
        nama_ayah_pria: 'Ida Bagus Putra',
        nama_ibu_pria: 'Ida Ayu Ratna',
        foto_pria: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=600',
        foto_sampul: '/assets/images/themes/tirta-dewata.jpg',
        tanggal_akad: futureDate,
        waktu_akad: '10:00',
        tempat_akad: 'Puri Taman Tirta, Ubud, Gianyar, Bali',
        map_link_akad: 'https://maps.google.com',
        tanggal_resepsi: futureDate,
        waktu_resepsi: '17:30',
        tempat_resepsi: 'Lotus Water Courtyard, Ubud, Bali',
        map_link_resepsi: 'https://maps.google.com',
        alamat_kado_fisik: 'Jl. Raya Campuhan No. 17, Ubud, Bali',
        qris_url: DEMO_QRIS_DATA_URI,
        music_url: '/music/AThousandYears.mp3',
        video_prewedding: DEMO_VIDEO_URL,
        quotes: 'Di balik gerbang suci dan gemericik tirta abadi, dua jiwa memohon keharmonisan semesta.',
        house_rules: JSON.stringify([
          { icon: 'dress', text: 'Kebaya / Endek Bali / Senja Gold & Earth Tone' },
          { icon: 'clock', text: 'Resepsi senja dimulai pukul 17.30 WITA' },
        ]),
        love_story: JSON.stringify([
          { year: '2021', title: 'Senja di Campuhan', text: 'Pertemuan penuh kehangatan di jantung Ubud.' },
          { year: '2026', title: 'Upacara Pawiwahan', text: 'Mengikat janji suci di hadapan Ida Sang Hyang Widhi Wasa.' },
        ]),
        created_at: now,
        updated_at: now,
      },
      {
        id: 'demo-chateau-id',
        slug: 'demo-chateau',
        order_code: 'FLX-DEMO-016',
        status: 'published',
        tier: 'exclusive',
        theme: 'chateau',
        theme_color: 'limestone-gold',
        is_locked: false,
        onboard_token: null,
        edit_token: 'demo-edit-chateau',
        expires_at: expiresOneYear,
        nama_wanita: 'Camille',
        nama_lengkap_wanita: 'Camille Laurentia, M.Sc.',
        nama_ayah_wanita: 'Henri Wijaya',
        nama_ibu_wanita: 'Margaux Halim',
        foto_wanita: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=600',
        nama_pria: 'Julian',
        nama_lengkap_pria: 'Julian Alexander, MBA',
        nama_ayah_pria: 'Robert Alexander',
        nama_ibu_pria: 'Vivienne Tan',
        foto_pria: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600',
        foto_sampul: '/assets/images/themes/imperial-chateau.jpg',
        tanggal_akad: futureDate,
        waktu_akad: '16:00',
        tempat_akad: 'Glass Orangery Pavilion, Jakarta Selatan',
        map_link_akad: 'https://maps.google.com',
        tanggal_resepsi: futureDate,
        waktu_resepsi: '19:00',
        tempat_resepsi: 'Grand Limestone Chateau Hall, Dharmawangsa',
        map_link_resepsi: 'https://maps.google.com',
        alamat_kado_fisik: 'Jl. Wijaya IX No. 5, Kebayoran Baru, Jakarta',
        qris_url: DEMO_QRIS_DATA_URI,
        music_url: '/music/DieWithASmile.mp3',
        video_prewedding: DEMO_VIDEO_URL,
        quotes: 'Di bawah cahaya lampu gantung orangerie, kami merayakan kisah cinta yang abadi melintasi waktu.',
        house_rules: JSON.stringify([
          { icon: 'dress', text: 'Black Tie / Formal Evening Gown / Champagne' },
          { icon: 'clock', text: 'Welcome champagne di taman air pukul 18.30 WIB' },
        ]),
        love_story: JSON.stringify([
          { year: '2019', title: 'Musim Gugur', text: 'Langkah pertama di jalanan kota tua yang menjadi kenangan.' },
          { year: '2026', title: 'Chateau Gala', text: 'Merayakan janji sehidup semati bersama seluruh kerabat.' },
        ]),
        created_at: now,
        updated_at: now,
      },
      {
        id: 'sample-order-id',
        slug: null,
        order_code: 'FLX-2026-4821',
        status: 'pending_order',
        tier: 'premium',
        theme: 'botanical',
        theme_color: 'sage',
        customer_name: 'Rina & Fadli',
        customer_whatsapp: '6281234567890',
        referral_code: 'ZCKY10',
        nama_wanita: 'Rina',
        nama_pria: 'Fadli',
        tanggal_akad: futureDate,
        is_locked: false,
        onboard_token: null,
        edit_token: 'demo-edit-order-1',
        created_at: now,
        updated_at: now,
      },
      {
        id: 'sample-onboard-id',
        slug: null,
        order_code: 'FLX-2026-4810',
        status: 'onboarding',
        tier: 'premium',
        theme: 'luxury',
        theme_color: 'gold',
        customer_name: 'Tari & Gilang',
        customer_whatsapp: '6285711223344',
        referral_code: 'WO-BRK',
        is_locked: false,
        onboard_token: 'demo-onboard-123',
        edit_token: 'demo-edit-sample',
        created_at: now,
        updated_at: now,
      }
    ],
    bank_accounts: [
      ...makeDemoBanks('demo-luxury-id', 'Sarah Anderson', 'Naufal Farrel', 1100),
      ...makeDemoBanks('demo-classic-id', 'Ayu Lestari', 'Bagas Prasetyo', 2200),
      ...makeDemoBanks('demo-botanical-id', 'Nadia Larasati', 'Dimas Anggara', 3300),
      ...makeDemoBanks('demo-modern-id', 'Clara Wijaya', 'Kevin Hartono', 4400),
      ...makeDemoBanks('demo-heritage-id', 'Sekar Arum', 'Arya Prabowo', 5500),
      ...makeDemoBanks('demo-celestial-id', 'Aurelia Kirana', 'Julian Mahendra', 6600),
      ...makeDemoBanks('demo-velvet-id', 'Bianca Natalia', 'Adrian Darmawan', 7700),
      ...makeDemoBanks('demo-paper-id', 'Nisa Larasati', 'Ardiansyah Putra', 8800),
      ...makeDemoBanks('demo-coastal-id', 'Elena Kirana', 'Raka Mahendra', 9900),
      ...makeDemoBanks('demo-deco-id', 'Claire Antoinette', 'Damian Prasetyo', 1010),
      ...makeDemoBanks('demo-serambi-id', 'Salma Khairunnisa', 'Farhan Alamsyah', 1111),
      ...makeDemoBanks('demo-nabawi-id', 'Hana Azzahra', 'Zayd Al-Faruq', 1212),
      ...makeDemoBanks('demo-pavilion-id', 'Keira Natalie', 'Daniel Wijaya', 1313),
      ...makeDemoBanks('demo-mahligai-id', 'Cut Meutia Sari', 'Teuku Rizky', 1414),
      ...makeDemoBanks('demo-dewata-id', 'Ni Putu Indira', 'Ida Bagus Mahendra', 1515),
      ...makeDemoBanks('demo-chateau-id', 'Camille Laurentia', 'Julian Alexander', 1616),
    ],
    galleries: [
      ...makeDemoGalleries('demo-luxury-id', 0),
      ...makeDemoGalleries('demo-classic-id', 3),
      ...makeDemoGalleries('demo-botanical-id', 2),
      ...makeDemoGalleries('demo-modern-id', 6),
      ...makeDemoGalleries('demo-heritage-id', 4),
      ...makeDemoGalleries('demo-celestial-id', 5),
      ...makeDemoGalleries('demo-velvet-id', 7),
      ...makeDemoGalleries('demo-paper-id', 1),
      ...makeDemoGalleries('demo-coastal-id', 4),
      ...makeDemoGalleries('demo-deco-id', 6),
      ...makeDemoGalleries('demo-serambi-id', 2),
      ...makeDemoGalleries('demo-nabawi-id', 0),
      ...makeDemoGalleries('demo-pavilion-id', 5),
      ...makeDemoGalleries('demo-mahligai-id', 4),
      ...makeDemoGalleries('demo-dewata-id', 3),
      ...makeDemoGalleries('demo-chateau-id', 6),
    ],
    guestbook: [
      { id: 'gb-1', invitation_id: 'demo-luxury-id', nama: 'Raka Pratama', kehadiran: 'Hadir', pesan: 'Selamat menempuh hidup baru Sarah & Naufal! Semoga sakinah mawaddah warahmah.', created_at: now },
      { id: 'gb-2', invitation_id: 'demo-classic-id', nama: 'Dinda Kirana', kehadiran: 'Hadir', pesan: 'Bahagia selalu untuk Ayu dan Bagas!', created_at: now },
      { id: 'gb-3', invitation_id: 'demo-botanical-id', nama: 'Salsa Putri', kehadiran: 'Hadir', pesan: 'Selamat Nadia & Dimas, semoga langgeng hingga menua bersama!', created_at: now },
      { id: 'gb-4', invitation_id: 'demo-modern-id', nama: 'Michelle Tan', kehadiran: 'Hadir', pesan: 'Congrats Clara & Kevin! Wishing you a lifetime of love and laughter.', created_at: now },
      { id: 'gb-5', invitation_id: 'demo-heritage-id', nama: 'Raden Mas Bagus', kehadiran: 'Hadir', pesan: 'Nderek mangayubagya kagem Sekar lan Arya, mugi dados keluarga sakinah.', created_at: now },
      { id: 'gb-6', invitation_id: 'demo-celestial-id', nama: 'Nadia Tan', kehadiran: 'Hadir', pesan: 'Selamat Aurelia & Julian! Semoga selalu dilimpahi kebahagiaan.', created_at: now },
      { id: 'gb-7', invitation_id: 'demo-velvet-id', nama: 'Arman Hakim', kehadiran: 'Hadir', pesan: 'Best wishes for Bianca & Adrian, timeless love always!', created_at: now },
      { id: 'gb-8', invitation_id: 'demo-paper-id', nama: 'Tari Wijaya', kehadiran: 'Hadir', pesan: 'Selamat Nisa & Ardi! Semoga rumah tangganya selalu tenang dan berkah.', created_at: now },
      { id: 'gb-9', invitation_id: 'demo-coastal-id', nama: 'Kevin Santoso', kehadiran: 'Hadir', pesan: 'Congrats Elena & Raka, indah sekali konsep acaranya!', created_at: now },
      { id: 'gb-10', invitation_id: 'demo-deco-id', nama: 'Sophia Lim', kehadiran: 'Hadir', pesan: 'Wishing Claire & Damian a lifetime of elegance and joy!', created_at: now },
      { id: 'gb-11', invitation_id: 'demo-serambi-id', nama: 'Rayhan Hakim', kehadiran: 'Hadir', pesan: 'Selamat menempuh hidup baru Salma & Farhan! Barakallahu lakuma.', created_at: now },
      { id: 'gb-12', invitation_id: 'demo-nabawi-id', nama: 'Ust. Ahmad Fauzan', kehadiran: 'Hadir', pesan: 'Barakallahu laka wa baraka alaika wa jamaa bainakuma fi khair, Hana & Zayd.', created_at: now },
      { id: 'gb-13', invitation_id: 'demo-pavilion-id', nama: 'Grace Olivia', kehadiran: 'Hadir', pesan: 'Taman kacanya cantik sekali, bahagia selalu Keira & Daniel!', created_at: now },
      { id: 'gb-14', invitation_id: 'demo-mahligai-id', nama: 'Cut Nadia', kehadiran: 'Hadir', pesan: 'Selamat Meutia & Rizky, mahligai yang megah sekali!', created_at: now },
      { id: 'gb-15', invitation_id: 'demo-dewata-id', nama: 'Made Surya', kehadiran: 'Hadir', pesan: 'Rahajeng pawiwahan Indira & Bagus, dumogi langgeng riwekasan.', created_at: now },
      { id: 'gb-16', invitation_id: 'demo-chateau-id', nama: 'Laurent Chen', kehadiran: 'Hadir', pesan: 'Congrats Camille & Julian! Truly timeless elegance.', created_at: now },
    ],
    resellers: [
      { id: 'r-1', name: 'Zacky Partner', code: 'ZCKY10', commission_rate: 25000, status: 'Active', whatsapp: '6281299001122', created_at: now },
      { id: 'r-2', name: 'WO Berkah', code: 'WO-BRK', commission_rate: 30000, status: 'Active', whatsapp: '6285611223344', created_at: now },
      { id: 'r-3', name: 'Studio Abadi', code: 'ABADI-PIC', commission_rate: 20000, status: 'Inactive', whatsapp: '6287833445566', created_at: now },
    ],
    template_settings: THEME_CATALOG.map((t) => ({
      theme_id: t.id,
      min_tier: t.minTier,
      is_active: true,
      custom_description: t.desc,
      updated_at: now,
    })),
    admin_settings: [
      { id: 1, username: 'admin', password: 'password', display_name: 'Admin FluxWedding', email: 'admin@fluxwedding.id' }
    ]
  };
}

function getMockStore() {
  if (!globalThis.__fluxMockDb) {
    globalThis.__fluxMockDb = createInitialMockStore();
  }
  return globalThis.__fluxMockDb;
}

function generateId() {
  return 'id-' + Math.random().toString(36).substring(2, 10) + Date.now().toString(36);
}

function generateToken() {
  return Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 6);
}

export async function executeMockQuery(state) {
  const store = getMockStore();
  if (!store[state.table]) store[state.table] = [];
  const rows = store[state.table];

  const matchesFilters = (row) => {
    for (const f of state.filters) {
      if (f.type === 'eq' && row[f.col] !== f.val) return false;
    }
    if (state.orFilter) {
      const clauses = state.orFilter.split(',');
      const anyMatch = clauses.some((clause) => {
        const match = clause.match(/^([^.]+)\.ilike\.%(.*)%$/);
        if (!match) return false;
        const [, col, term] = match;
        const val = row[col];
        return typeof val === 'string' && val.toLowerCase().includes(term.toLowerCase());
      });
      if (!anyMatch) return false;
    }
    return true;
  };

  const attachRelations = (row) => {
    if (!row || state.table !== 'invitations') return row;
    const enriched = { ...row };
    if (state.selectClause.includes('bank_accounts')) {
      enriched.bank_accounts = store.bank_accounts.filter((b) => b.invitation_id === row.id);
    }
    if (state.selectClause.includes('galleries')) {
      enriched.galleries = store.galleries.filter((g) => g.invitation_id === row.id);
    }
    if (state.selectClause.includes('guestbook')) {
      enriched.guestbook = store.guestbook.filter((gb) => gb.invitation_id === row.id);
    }
    return enriched;
  };

  if (state.op === 'upsert') {
    const items = Array.isArray(state.payload) ? state.payload : [state.payload];
    const conflictKey = state.onConflict || 'id';
    const upserted = items.map((item) => {
      const idx = rows.findIndex((r) => r[conflictKey] === item[conflictKey]);
      if (idx !== -1) {
        rows[idx] = { ...rows[idx], ...item, updated_at: new Date().toISOString() };
        return attachRelations(rows[idx]);
      }
      const newItem = {
        id: item.id || generateId(),
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        ...item,
      };
      rows.push(newItem);
      return attachRelations(newItem);
    });
    if (state.singleMode === 'single') {
      return { data: upserted[0] || null, error: null };
    }
    return { data: upserted, error: null };
  }

  if (state.op === 'insert') {
    const items = Array.isArray(state.payload) ? state.payload : [state.payload];
    const inserted = items.map((item) => {
      const newItem = {
        id: item.id || generateId(),
        created_at: item.created_at || new Date().toISOString(),
        updated_at: item.updated_at || new Date().toISOString(),
        ...item,
      };
      if (state.table === 'invitations') {
        if (newItem.status === 'onboarding' && !('onboard_token' in item)) {
          newItem.onboard_token = generateToken();
        }
        if (!('edit_token' in item)) {
          newItem.edit_token = generateToken();
        }
        if (!('is_locked' in item)) {
          newItem.is_locked = false;
        }
      }
      rows.push(newItem);
      return attachRelations(newItem);
    });

    if (state.singleMode === 'single') {
      return { data: inserted[0] || null, error: null };
    }
    return { data: inserted, error: null };
  }

  if (state.op === 'update') {
    const updated = [];
    for (let i = 0; i < rows.length; i++) {
      if (matchesFilters(rows[i])) {
        rows[i] = { ...rows[i], ...state.payload, updated_at: state.payload.updated_at || new Date().toISOString() };
        updated.push(attachRelations(rows[i]));
      }
    }
    if (state.singleMode === 'single') {
      return { data: updated[0] || null, error: null };
    }
    return { data: updated, error: null };
  }

  if (state.op === 'delete') {
    const kept = [];
    const removed = [];
    for (const row of rows) {
      if (matchesFilters(row)) removed.push(row);
      else kept.push(row);
    }
    store[state.table] = kept;
    if (state.table === 'invitations') {
      const removedIds = new Set(removed.map((r) => r.id));
      store.bank_accounts = store.bank_accounts.filter((b) => !removedIds.has(b.invitation_id));
      store.galleries = store.galleries.filter((g) => !removedIds.has(g.invitation_id));
      store.guestbook = store.guestbook.filter((gb) => !removedIds.has(gb.invitation_id));
    }
    return { data: removed, error: null };
  }

  let result = rows.filter(matchesFilters).map(attachRelations);
  const totalCount = result.length;

  for (const ord of state.orders) {
    result.sort((a, b) => {
      const av = a[ord.col] ?? '';
      const bv = b[ord.col] ?? '';
      if (av < bv) return ord.ascending ? -1 : 1;
      if (av > bv) return ord.ascending ? 1 : -1;
      return 0;
    });
  }

  if (state.rangeBounds) {
    result = result.slice(state.rangeBounds.from, state.rangeBounds.to + 1);
  }

  if (state.singleMode === 'single') {
    if (result.length === 0) {
      return { data: null, error: { message: 'Not found', code: 'PGRST116' }, count: totalCount };
    }
    return { data: result[0], error: null, count: totalCount };
  }
  if (state.singleMode === 'maybeSingle') {
    return { data: result[0] || null, error: null, count: totalCount };
  }

  return {
    data: result,
    error: null,
    count: state.countOption === 'exact' ? totalCount : undefined,
  };
}

function createMockClient() {
  const from = (table) => {
    const state = {
      table,
      op: 'select',
      selectClause: '*',
      countOption: null,
      filters: [],
      orFilter: null,
      orders: [],
      rangeBounds: null,
      singleMode: null,
      payload: null,
      onConflict: null,
    };

    const execute = async () => {
      if (typeof window !== 'undefined') {
        const res = await fetch('/api/mock-supabase', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(state),
        });
        return res.json();
      }
      return executeMockQuery(state);
    };

    const builder = {
      select(cols = '*', opts = {}) {
        state.selectClause = cols;
        if (opts && opts.count) state.countOption = opts.count;
        return builder;
      },
      insert(payload) {
        state.op = 'insert';
        state.payload = payload;
        return builder;
      },
      upsert(payload, opts = {}) {
        state.op = 'upsert';
        state.payload = payload;
        state.onConflict = opts?.onConflict || 'id';
        return builder;
      },
      update(payload) {
        state.op = 'update';
        state.payload = payload;
        return builder;
      },
      delete() {
        state.op = 'delete';
        return builder;
      },
      eq(col, val) {
        state.filters.push({ type: 'eq', col, val });
        return builder;
      },
      or(expr) {
        state.orFilter = expr;
        return builder;
      },
      order(col, opts = { ascending: true }) {
        state.orders.push({ col, ascending: opts?.ascending !== false });
        return builder;
      },
      range(fromIdx, toIdx) {
        state.rangeBounds = { from: fromIdx, to: toIdx };
        return builder;
      },
      single() {
        state.singleMode = 'single';
        return execute();
      },
      maybeSingle() {
        state.singleMode = 'maybeSingle';
        return execute();
      },
      then(resolve, reject) {
        return execute().then(resolve, reject);
      },
    };

    return builder;
  };

  return { from };
}

if (!hasSupabasePublic) {
  console.warn('[AI Studio] Supabase env vars not configured — using in-memory mock store');
}

export const supabase = hasSupabasePublic
  ? createClient(supabaseUrl, supabaseAnonKey)
  : createMockClient();

export const supabaseAdmin =
  supabaseUrl && supabaseServiceKey
    ? createClient(supabaseUrl, supabaseServiceKey)
    : hasSupabasePublic
    ? createClient(supabaseUrl, supabaseAnonKey)
    : createMockClient();

export function getBuiltInDemoInvitation(slug) {
  if (!slug) return null;
  const store = createInitialMockStore();
  const inv = store.invitations.find((item) => item.slug === slug && item.status === 'published');
  if (!inv) return null;
  return {
    ...inv,
    map_link_kado_fisik: inv.map_link_kado_fisik || DEMO_MAP_LINK,
    bank_accounts: store.bank_accounts.filter((b) => b.invitation_id === inv.id),
    galleries: store.galleries.filter((g) => g.invitation_id === inv.id),
  };
}

export function getBuiltInMasterDemo() {
  const base = getBuiltInDemoInvitation('demo-luxury');
  if (!base) return null;
  return {
    ...base,
    id: 'master-demo-id',
    slug: 'master-demo',
    order_code: 'FLX-MASTER-DEMO',
    tier: 'exclusive',
    theme: 'luxury',
    theme_color: 'gold',
    qris_url: DEMO_QRIS_DATA_URI,
    video_prewedding: DEMO_VIDEO_URL,
    map_link_kado_fisik: base.map_link_kado_fisik || DEMO_MAP_LINK,
  };
}

export function getBuiltInDemoGuestbook(invitationId) {
  const store = createInitialMockStore();
  const matched = store.guestbook.filter((g) => g.invitation_id === invitationId);
  if (matched.length > 0) return matched;
  return [
    {
      id: 'gb-master-1',
      invitation_id: invitationId || 'master-demo-id',
      nama: 'Raka Pratama',
      kehadiran: 'Hadir',
      pesan: 'Selamat menempuh hidup baru! Semoga menjadi keluarga yang sakinah, mawaddah, dan warahmah.',
      created_at: new Date().toISOString(),
    },
    {
      id: 'gb-master-2',
      invitation_id: invitationId || 'master-demo-id',
      nama: 'Dinda Kirana',
      kehadiran: 'Hadir',
      pesan: 'Bahagia selalu untuk kalian berdua, lancar sampai hari H ya!',
      created_at: new Date().toISOString(),
    },
    {
      id: 'gb-master-3',
      invitation_id: invitationId || 'master-demo-id',
      nama: 'Arif Wibowo',
      kehadiran: 'Tidak Hadir',
      pesan: 'Mohon maaf belum bisa hadir langsung, doa terbaik selalu menyertai perjalanan baru kalian.',
      created_at: new Date().toISOString(),
    },
  ];
}

function parseJsonArraySafe(raw) {
  if (!raw) return [];
  if (Array.isArray(raw)) return raw;
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function hydrateDemoInvitation(inv, slug = 'demo-luxury') {
  const fallbackSeed = getBuiltInDemoInvitation(slug) || getBuiltInMasterDemo();
  if (!inv) return fallbackSeed;
  if (!fallbackSeed) return inv;

  const existingGalleries = Array.isArray(inv.galleries)
    ? [...inv.galleries]
        .filter((g) => g && typeof g.image_url === 'string' && g.image_url.trim())
        .sort((a, b) => (a.position ?? 0) - (b.position ?? 0))
    : [];
  const usedGalleryUrls = new Set(existingGalleries.map((g) => g.image_url.trim()));
  const mergedGalleries = [...existingGalleries];
  for (const seedGal of fallbackSeed.galleries || []) {
    if (mergedGalleries.length >= 12) break;
    if (seedGal?.image_url && !usedGalleryUrls.has(seedGal.image_url)) {
      usedGalleryUrls.add(seedGal.image_url);
      mergedGalleries.push({ ...seedGal, id: seedGal.id || `pad-g-${mergedGalleries.length}` });
    }
  }
  const normalizedGalleries = mergedGalleries.slice(0, 12).map((g, idx) => ({
    ...g,
    position: idx,
  }));

  const existingBanks = Array.isArray(inv.bank_accounts)
    ? inv.bank_accounts.filter(
        (b) => b && String(b.bank_name || '').trim() && String(b.account_number || '').trim()
      )
    : [];
  const usedBankKeys = new Set(
    existingBanks.map((b) => `${String(b.bank_name).trim().toLowerCase()}|${String(b.account_number).trim()}`)
  );
  const mergedBanks = [...existingBanks];
  for (const seedBank of fallbackSeed.bank_accounts || []) {
    if (mergedBanks.length >= 10) break;
    const key = `${String(seedBank.bank_name).trim().toLowerCase()}|${String(seedBank.account_number).trim()}`;
    if (!usedBankKeys.has(key)) {
      usedBankKeys.add(key);
      mergedBanks.push(seedBank);
    }
  }

  const existingStories = parseJsonArraySafe(inv.love_story).filter(
    (s) => s && (String(s.title || '').trim() || String(s.text || '').trim())
  );
  const seedStories = parseJsonArraySafe(fallbackSeed.love_story);
  const mergedStories = [...existingStories];
  for (const st of seedStories) {
    if (mergedStories.length >= 5) break;
    if (!mergedStories.some((e) => e.year === st.year && e.title === st.title)) {
      mergedStories.push(st);
    }
  }

  const existingRules = parseJsonArraySafe(inv.house_rules).filter(
    (r) => r && String(r.text || '').trim()
  );
  const seedRules = parseJsonArraySafe(fallbackSeed.house_rules);
  const mergedRules = [...existingRules];
  for (const rl of seedRules) {
    if (mergedRules.length >= 6) break;
    if (!mergedRules.some((e) => String(e.text).trim().toLowerCase() === String(rl.text).trim().toLowerCase())) {
      mergedRules.push(rl);
    }
  }

  const rawVideo = typeof inv.video_prewedding === 'string' ? inv.video_prewedding.trim() : '';
  const safeVideo =
    rawVideo && !rawVideo.includes('dQw4w9WgXcQ') ? rawVideo : DEMO_VIDEO_URL;

  return {
    ...fallbackSeed,
    ...inv,
    galleries: normalizedGalleries,
    bank_accounts: mergedBanks.slice(0, 10),
    love_story: JSON.stringify(mergedStories),
    house_rules: JSON.stringify(mergedRules),
    qris_url: DEMO_QRIS_DATA_URI,
    alamat_kado_fisik:
      inv.alamat_kado_fisik && String(inv.alamat_kado_fisik).trim()
        ? inv.alamat_kado_fisik
        : fallbackSeed.alamat_kado_fisik,
    map_link_kado_fisik:
      inv.map_link_kado_fisik && String(inv.map_link_kado_fisik).trim()
        ? inv.map_link_kado_fisik
        : fallbackSeed.map_link_kado_fisik || DEMO_MAP_LINK,
    video_prewedding: safeVideo,
  };
}