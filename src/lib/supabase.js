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

function createInitialMockStore() {
  const now = new Date().toISOString();
  const futureDate = new Date(Date.now() + 45 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
  const expiresOneYear = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString();
  const expiresSixMonths = new Date(Date.now() + 180 * 24 * 60 * 60 * 1000).toISOString();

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
        music_url: '/music/DieWithASmile.mp3',
        video_prewedding: 'https://youtu.be/dQw4w9WgXcQ',
        quotes: 'Cinta tidak berupa tatapan satu sama lain, tetapi memandang ke luar bersama ke arah yang sama.',
        house_rules: JSON.stringify([
          { icon: 'clock', text: 'Mohon hadir 15 menit sebelum acara dimulai' },
          { icon: 'dress', text: 'Dress code: Formal / Batik Elegan' },
          { icon: 'camera', text: 'Abadikan momen dengan tagar #SarahNaufal' }
        ]),
        love_story: JSON.stringify([
          { year: '2021', title: 'Pertama Bertemu', text: 'Dipertemukan dalam sebuah proyek kolaborasi di Jakarta.' },
          { year: '2023', title: 'Komitmen Bersama', text: 'Memutuskan untuk melangkah ke jenjang yang lebih serius.' },
          { year: '2025', title: 'Lamaran', text: 'Dihadiri keluarga tercinta dalam suasana hangat dan penuh syukur.' }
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
        music_url: '/music/AThousandYears.mp3',
        video_prewedding: null,
        quotes: 'Di antara tanda-tanda kebesaran-Nya ialah Dia menciptakan pasangan-pasangan untukmu agar kamu merasa tenteram kepadanya. (QS. Ar-Rum: 21)',
        house_rules: JSON.stringify([
          { icon: 'clock', text: 'Acara dimulai tepat waktu pukul 09.00 WIB' },
          { icon: 'dress', text: 'Busana: Kebaya / Batik Tradisional' }
        ]),
        love_story: JSON.stringify([
          { year: '2020', title: 'Kampus Biru', text: 'Kisah bermula dari pertemuan singkat di perpustakaan kampus.' },
          { year: '2024', title: 'Restu Orang Tua', text: 'Dua keluarga bersatu merestui niat suci kami.' }
        ]),
        created_at: now,
        updated_at: now,
      },
      {
        id: 'demo-botanical-id',
        slug: 'demo-botanical',
        order_code: 'FLX-DEMO-003',
        status: 'published',
        tier: 'premium',
        theme: 'botanical',
        theme_color: 'sage',
        is_locked: false,
        onboard_token: null,
        edit_token: 'demo-edit-botanical',
        expires_at: expiresSixMonths,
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
        alamat_kado_fisik: null,
        music_url: '/music/LaguPernikahanKita.mp3',
        video_prewedding: null,
        quotes: 'Seperti akar yang saling menguatkan dalam diam, cinta tumbuh menjadi rumah yang teduh.',
        house_rules: JSON.stringify([
          { icon: 'dress', text: 'Garden Attire: Sage, Cream, atau Earth Tones' },
          { icon: 'clock', text: 'Pintu taman dibuka 20 menit sebelum akad' }
        ]),
        love_story: JSON.stringify([
          { year: '2021', title: 'Pameran Arsitektur', text: 'Bertemu saat mendiskusikan desain ruang terbuka hijau.' },
          { year: '2024', title: 'Taman Hutan Kota', text: 'Berjanji untuk tumbuh bersama di setiap musim.' }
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
        music_url: '/music/UntilIFoundYou.mp3',
        video_prewedding: null,
        quotes: 'Dua jiwa namun satu pikiran, dua hati namun satu detak.',
        house_rules: JSON.stringify([
          { icon: 'dress', text: 'Cocktail Attire / Earth Tones' },
          { icon: 'phone', text: 'Unplugged ceremony during vows' }
        ]),
        love_story: JSON.stringify([
          { year: '2022', title: 'First Coffee', text: 'Met at a specialty coffee shop in Senopati.' },
          { year: '2024', title: 'She Said Yes', text: 'Proposed under the sunset sky in Bali.' }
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
        music_url: '/music/chrisye-untukmu.mp3',
        video_prewedding: 'https://youtu.be/dQw4w9WgXcQ',
        quotes: 'Tresno jalaran soko kulino, mugi tansah pinaringan berkah lan katentreman.',
        house_rules: JSON.stringify([
          { icon: 'dress', text: 'Busana Adat / Batik Tulis / Kebaya' },
          { icon: 'clock', text: 'Prosesi Panggih dimulai pukul 09.30 WIB' }
        ]),
        love_story: JSON.stringify([
          { year: '2019', title: 'Pertemuan Pertama', text: 'Berkenalan dalam acara pelestarian budaya di Surakarta.' },
          { year: '2022', title: 'Menyatukan Langkah', text: 'Menjalin hubungan jarak jauh Jakarta - Yogyakarta.' },
          { year: '2025', title: 'Srah-Srahan', text: 'Keluarga besar berkumpul mengikat janji suci.' }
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
        music_url: '/music/AThousandYears.mp3',
        video_prewedding: 'https://youtu.be/dQw4w9WgXcQ',
        quotes: 'Di bawah langit yang sama, dua cahaya lembut menemukan rumahnya satu sama lain.',
        house_rules: JSON.stringify([
          { icon: 'dress', text: 'Soft Pastel, Pearl Ivory, atau Champagne' },
          { icon: 'clock', text: 'Registrasi tamu dibuka pukul 09.30 WIB' },
          { icon: 'camera', text: 'Abadikan momen dengan tagar #AureliaJulian' },
          { icon: 'heart', text: 'Doa restu Anda adalah kado terindah' }
        ]),
        love_story: JSON.stringify([
          { year: '2021', title: 'Senja Pertama', text: 'Berkenalan di pameran seni kontemporer saat hujan reda.' },
          { year: '2023', title: 'Menata Harapan', text: 'Saling menemani dalam setiap langkah dan mimpi baru.' },
          { year: '2025', title: 'Janji Mutiara', text: 'Mengikat komitmen di hadapan kedua keluarga tercinta.' }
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
        music_url: '/music/DieWithASmile.mp3',
        video_prewedding: 'https://youtu.be/dQw4w9WgXcQ',
        quotes: 'Cinta sejati tidak pernah terburu-buru; ia tenang, dalam, dan abadi seperti malam berbintang.',
        house_rules: JSON.stringify([
          { icon: 'dress', text: 'Black Tie / Evening Gown / Dark Velvet' },
          { icon: 'clock', text: 'Gala dinner dimulai tepat pukul 19.00 WIB' },
          { icon: 'phone', text: 'Mohon atur ponsel ke mode hening saat prosesi' },
          { icon: 'heart', text: 'Kehadiran Anda merupakan kehormatan terbesar' }
        ]),
        love_story: JSON.stringify([
          { year: '2020', title: 'Malam Pertama di Jakarta', text: 'Dipertemukan dalam jamuan amal tahunan di kawasan Senayan.' },
          { year: '2023', title: 'Satu Arah', text: 'Memutuskan merencanakan masa depan bersama di tengah kesibukan masing-masing.' },
          { year: '2025', title: 'Lamaran Malam', text: 'Mengikat janji suci di bawah cahaya lilin dan restu keluarga.' }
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
      { id: 'b-1', invitation_id: 'demo-luxury-id', bank_name: 'BCA', account_number: '8820192837', account_name: 'Sarah Anderson' },
      { id: 'b-2', invitation_id: 'demo-luxury-id', bank_name: 'Mandiri', account_number: '1240098765432', account_name: 'Naufal Farrel' },
      { id: 'b-3', invitation_id: 'demo-classic-id', bank_name: 'BNI', account_number: '0448129012', account_name: 'Ayu Lestari' },
      { id: 'b-4', invitation_id: 'demo-botanical-id', bank_name: 'BCA', account_number: '7182901122', account_name: 'Nadia Larasati' },
      { id: 'b-5', invitation_id: 'demo-modern-id', bank_name: 'BCA', account_number: '5271908821', account_name: 'Clara Wijaya' },
      { id: 'b-6', invitation_id: 'demo-heritage-id', bank_name: 'Mandiri', account_number: '1370009911882', account_name: 'Sekar Arum' },
      { id: 'b-7', invitation_id: 'demo-celestial-id', bank_name: 'BCA', account_number: '6410283746', account_name: 'Aurelia Kirana' },
      { id: 'b-8', invitation_id: 'demo-celestial-id', bank_name: 'Mandiri', account_number: '1240081927364', account_name: 'Julian Mahendra' },
      { id: 'b-9', invitation_id: 'demo-velvet-id', bank_name: 'BCA', account_number: '7719203847', account_name: 'Bianca Natalia' },
      { id: 'b-10', invitation_id: 'demo-velvet-id', bank_name: 'BNI', account_number: '0819283746', account_name: 'Adrian Darmawan' },
    ],
    galleries: [
      { id: 'g-1', invitation_id: 'demo-luxury-id', image_url: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800', position: 0 },
      { id: 'g-2', invitation_id: 'demo-luxury-id', image_url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=800', position: 1 },
      { id: 'g-3', invitation_id: 'demo-luxury-id', image_url: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=800', position: 2 },
      { id: 'g-4', invitation_id: 'demo-classic-id', image_url: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=800', position: 0 },
      { id: 'g-5', invitation_id: 'demo-classic-id', image_url: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=800', position: 1 },
      { id: 'g-6', invitation_id: 'demo-botanical-id', image_url: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=800', position: 0 },
      { id: 'g-7', invitation_id: 'demo-botanical-id', image_url: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=800', position: 1 },
      { id: 'g-8', invitation_id: 'demo-botanical-id', image_url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=800', position: 2 },
      { id: 'g-9', invitation_id: 'demo-modern-id', image_url: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=800', position: 0 },
      { id: 'g-10', invitation_id: 'demo-modern-id', image_url: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=800', position: 1 },
      { id: 'g-11', invitation_id: 'demo-heritage-id', image_url: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=800', position: 0 },
      { id: 'g-12', invitation_id: 'demo-heritage-id', image_url: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800', position: 1 },
      { id: 'g-13', invitation_id: 'demo-heritage-id', image_url: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=800', position: 2 },
      { id: 'g-14', invitation_id: 'demo-celestial-id', image_url: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=800', position: 0 },
      { id: 'g-15', invitation_id: 'demo-celestial-id', image_url: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=800', position: 1 },
      { id: 'g-16', invitation_id: 'demo-celestial-id', image_url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=800', position: 2 },
      { id: 'g-17', invitation_id: 'demo-celestial-id', image_url: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800', position: 3 },
      { id: 'g-18', invitation_id: 'demo-velvet-id', image_url: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=800', position: 0 },
      { id: 'g-19', invitation_id: 'demo-velvet-id', image_url: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800', position: 1 },
      { id: 'g-20', invitation_id: 'demo-velvet-id', image_url: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=800', position: 2 },
      { id: 'g-21', invitation_id: 'demo-velvet-id', image_url: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=800', position: 3 },
      { id: 'g-22', invitation_id: 'demo-velvet-id', image_url: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=800', position: 4 },
    ],
    guestbook: [
      { id: 'gb-1', invitation_id: 'demo-luxury-id', nama: 'Raka Pratama', kehadiran: 'Hadir', pesan: 'Selamat menempuh hidup baru Sarah & Naufal! Semoga sakinah mawaddah warahmah.', created_at: now },
      { id: 'gb-2', invitation_id: 'demo-classic-id', nama: 'Dinda Kirana', kehadiran: 'Hadir', pesan: 'Bahagia selalu untuk Ayu dan Bagas!', created_at: now },
      { id: 'gb-3', invitation_id: 'demo-botanical-id', nama: 'Salsa Putri', kehadiran: 'Hadir', pesan: 'Selamat Nadia & Dimas, semoga langgeng hingga menua bersama!', created_at: now },
      { id: 'gb-4', invitation_id: 'demo-modern-id', nama: 'Michelle Tan', kehadiran: 'Hadir', pesan: 'Congrats Clara & Kevin! Wishing you a lifetime of love and laughter.', created_at: now },
      { id: 'gb-5', invitation_id: 'demo-heritage-id', nama: 'Raden Mas Bagus', kehadiran: 'Hadir', pesan: 'Nderek mangayubagya kagem Sekar lan Arya, mugi dados keluarga sakinah.', created_at: now },
      { id: 'gb-6', invitation_id: 'demo-celestial-id', nama: 'Nadia Tan', kehadiran: 'Hadir', pesan: 'Selamat Aurelia & Julian! Semoga selalu dilimpahi kebahagiaan.', created_at: now },
      { id: 'gb-7', invitation_id: 'demo-velvet-id', nama: 'Arman Hakim', kehadiran: 'Hadir', pesan: 'Best wishes for Bianca & Adrian, timeless love always!', created_at: now },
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
    bank_accounts: store.bank_accounts.filter((b) => b.invitation_id === inv.id),
    galleries: store.galleries.filter((g) => g.invitation_id === inv.id),
  };
}

export function getBuiltInDemoGuestbook(invitationId) {
  const store = createInitialMockStore();
  return store.guestbook.filter((g) => g.invitation_id === invitationId);
}