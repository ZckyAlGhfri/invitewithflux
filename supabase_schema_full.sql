-- ============================================================================
-- FluxWedding Complete Database Schema & Starter Seed (Supabase PostgreSQL)
-- Jalankan SELURUH isi file ini di Supabase -> SQL Editor -> New Query -> Run
-- Aman dijalankan ulang (menggunakan IF NOT EXISTS & ON CONFLICT DO NOTHING).
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- ----------------------------------------------------------------------------
-- 1. TABEL UTAMA: invitations
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS invitations (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  slug text UNIQUE,
  order_code text,
  status text NOT NULL DEFAULT 'pending_order',
  tier text NOT NULL DEFAULT 'basic',
  theme text NOT NULL DEFAULT 'luxury',
  theme_color text DEFAULT 'gold',
  is_locked boolean NOT NULL DEFAULT false,
  onboard_token text UNIQUE,
  edit_token text UNIQUE DEFAULT replace(gen_random_uuid()::text, '-', ''),
  expires_at timestamptz,

  -- Data Pemesan & Referral Order
  customer_name text,
  customer_whatsapp text,
  referral_code text,

  -- Data Mempelai Wanita
  nama_wanita text,
  nama_lengkap_wanita text,
  nama_ayah_wanita text,
  nama_ibu_wanita text,
  foto_wanita text,

  -- Data Mempelai Pria
  nama_pria text,
  nama_lengkap_pria text,
  nama_ayah_pria text,
  nama_ibu_pria text,
  foto_pria text,

  -- Media & Acara
  foto_sampul text,
  tanggal_akad date,
  waktu_akad text,
  tempat_akad text,
  map_link_akad text,
  tanggal_resepsi date,
  waktu_resepsi text,
  tempat_resepsi text,
  map_link_resepsi text,

  -- Fitur Tambahan & Kado
  salam_pembuka text DEFAULT 'universal',
  qris_url text,
  closing_text text,
  alamat_kado_fisik text,
  map_link_kado_fisik text,
  music_url text,
  video_prewedding text,
  quotes text,
  quote_title text,
  house_rules text,
  love_story text,

  -- Kurasi Portofolio & Testimoni Klien
  portfolio_consent text DEFAULT 'private',
  show_in_portfolio boolean NOT NULL DEFAULT false,
  testimonial_text text,
  testimonial_rating integer,

  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Pastikan kolom baru tersedia bila tabel sudah dibuat sebelumnya
ALTER TABLE invitations ADD COLUMN IF NOT EXISTS order_code text;
ALTER TABLE invitations ADD COLUMN IF NOT EXISTS customer_name text;
ALTER TABLE invitations ADD COLUMN IF NOT EXISTS customer_whatsapp text;
ALTER TABLE invitations ADD COLUMN IF NOT EXISTS referral_code text;
ALTER TABLE invitations ADD COLUMN IF NOT EXISTS expires_at timestamptz;
ALTER TABLE invitations ADD COLUMN IF NOT EXISTS video_prewedding text;
ALTER TABLE invitations ADD COLUMN IF NOT EXISTS theme_color text DEFAULT 'gold';
ALTER TABLE invitations ADD COLUMN IF NOT EXISTS salam_pembuka text DEFAULT 'universal';
ALTER TABLE invitations ADD COLUMN IF NOT EXISTS qris_url text;
ALTER TABLE invitations ADD COLUMN IF NOT EXISTS closing_text text;
ALTER TABLE invitations ADD COLUMN IF NOT EXISTS quote_title text;
ALTER TABLE invitations ADD COLUMN IF NOT EXISTS map_link_kado_fisik text;
ALTER TABLE invitations ADD COLUMN IF NOT EXISTS portfolio_consent text DEFAULT 'private';
ALTER TABLE invitations ADD COLUMN IF NOT EXISTS show_in_portfolio boolean NOT NULL DEFAULT false;
ALTER TABLE invitations ADD COLUMN IF NOT EXISTS testimonial_text text;
ALTER TABLE invitations ADD COLUMN IF NOT EXISTS testimonial_rating integer;

CREATE INDEX IF NOT EXISTS idx_invitations_slug ON invitations(slug);
CREATE INDEX IF NOT EXISTS idx_invitations_status ON invitations(status);
CREATE INDEX IF NOT EXISTS idx_invitations_onboard_token ON invitations(onboard_token);
CREATE INDEX IF NOT EXISTS idx_invitations_edit_token ON invitations(edit_token);

-- ----------------------------------------------------------------------------
-- 2. TABEL REKENING / KADO DIGITAL: bank_accounts
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS bank_accounts (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  invitation_id uuid NOT NULL REFERENCES invitations(id) ON DELETE CASCADE,
  bank_name text NOT NULL,
  account_number text NOT NULL,
  account_name text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_bank_accounts_invitation ON bank_accounts(invitation_id);

-- ----------------------------------------------------------------------------
-- 3. TABEL GALERI FOTO: galleries
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS galleries (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  invitation_id uuid NOT NULL REFERENCES invitations(id) ON DELETE CASCADE,
  image_url text NOT NULL,
  position integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_galleries_invitation ON galleries(invitation_id);

-- ----------------------------------------------------------------------------
-- 4. TABEL BUKU TAMU & RSVP: guestbook
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS guestbook (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  invitation_id uuid NOT NULL REFERENCES invitations(id) ON DELETE CASCADE,
  nama text NOT NULL,
  kehadiran text NOT NULL,
  pesan text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_guestbook_invitation ON guestbook(invitation_id);

-- ----------------------------------------------------------------------------
-- 5. TABEL RESELLER & AFILIASI: resellers
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS resellers (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL,
  code text UNIQUE NOT NULL,
  commission_rate integer NOT NULL DEFAULT 25000,
  status text NOT NULL DEFAULT 'Active',
  whatsapp text,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- ----------------------------------------------------------------------------
-- 6. TABEL PENGATURAN TEMPLATE: template_settings
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS template_settings (
  theme_id text PRIMARY KEY,
  min_tier text NOT NULL DEFAULT 'basic',
  is_active boolean NOT NULL DEFAULT true,
  custom_description text,
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- ----------------------------------------------------------------------------
-- 7. TABEL ADMIN: admin_settings
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS admin_settings (
  id integer PRIMARY KEY,
  username text NOT NULL,
  password text NOT NULL,
  display_name text,
  email text,
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Proteksi RLS untuk tabel sensitif (diakses server-side via SUPABASE_SERVICE_ROLE_KEY)
ALTER TABLE admin_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE resellers ENABLE ROW LEVEL SECURITY;

-- ============================================================================
-- DATA AWAL (SEED) - WAJIB AGAR LOGIN ADMIN, TEMPLATE & DEMO LANGSUNG JALAN
-- ============================================================================

-- Admin default (Segera ubah password di /dashboard/settings setelah login!)
INSERT INTO admin_settings (id, username, password, display_name, email)
VALUES (1, 'admin', 'password', 'Admin FluxWedding', 'admin@fluxwedding.id')
ON CONFLICT (id) DO NOTHING;

-- Katalog 10 Tema (Sinkron dengan Tier: Basic=3, Premium=7, Exclusive=10)
INSERT INTO template_settings (theme_id, min_tier, is_active, custom_description)
VALUES
  ('luxury', 'basic', true, 'Nuansa obsidian gelap mewah yang menyatu dari awal hingga penutup dengan aksen logam mulia.'),
  ('classic', 'basic', true, 'Terang, teduh, dan berwibawa dengan tekstur kertas linen dan bingkai letterpress ganda.'),
  ('paper', 'basic', true, 'Broadsheet editorial ala majalah Kinfolk dengan tipografi asimetris, garis kisi tegas, dan pita kontras tinta.'),
  ('botanical', 'premium', true, 'Kartu mengambang bergaya stationery mewah dengan 4 ilustrasi cat air botani berbeda.'),
  ('modern', 'premium', true, 'Gaya majalah pernikahan Editorial Vogue dengan kontras tajam dan tipografi serif elegan.'),
  ('celestial', 'premium', true, 'Nuansa mutiara bercahaya yang romantis, ringan, dan anggun dengan sapuan kabut cat air.'),
  ('coastal', 'premium', true, 'Kanvas penuh pesisir Mediterania yang mengalir mulus lewat lapisan ombak, pasir hangat, dan malam laut tenang.'),
  ('heritage', 'exclusive', true, 'Perpaduan motif Kawung utuh nan sakral dengan minimalisme arsitektural berbingkai emas.'),
  ('velvet', 'exclusive', true, 'Kemewahan ballroom malam haute-couture dengan tekstur satin gelap dan bingkai lengkung kuningan.'),
  ('deco', 'exclusive', true, 'Arsitektur marmer putih terang 1920-an berpadu panel lakuer permata, bingkai oktagonal, dan sinar sunburst.')
ON CONFLICT (theme_id) DO NOTHING;

-- 5 Undangan Demo Publik (/demo-luxury, /demo-classic, /demo-botanical, /demo-modern, /demo-heritage)
INSERT INTO invitations (
  slug, order_code, status, tier, theme, theme_color, is_locked, expires_at,
  nama_wanita, nama_lengkap_wanita, nama_ayah_wanita, nama_ibu_wanita, foto_wanita,
  nama_pria, nama_lengkap_pria, nama_ayah_pria, nama_ibu_pria, foto_pria,
  foto_sampul, tanggal_akad, waktu_akad, tempat_akad, map_link_akad,
  tanggal_resepsi, waktu_resepsi, tempat_resepsi, map_link_resepsi,
  alamat_kado_fisik, music_url, quotes, house_rules, love_story
)
VALUES
  (
    'demo-luxury', 'FLX-DEMO-001', 'published', 'exclusive', 'luxury', 'gold', false, now() + interval '365 days',
    'Sarah', 'Sarah Anderson, S.E.', 'Hendra Anderson', 'Ratna Wijaya', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600',
    'Naufal', 'Naufal Farrel, S.T.', 'Budi Pratama', 'Siti Aminah', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600',
    'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200',
    (current_date + 45), '08:00', 'Masjid Agung Al-Azhar, Jakarta Selatan', 'https://maps.google.com',
    (current_date + 45), '11:00', 'Grand Ballroom Kempinski, Jakarta Pusat', 'https://maps.google.com',
    'Jl. Kemang Raya No. 88, Jakarta Selatan 12730', '/music/DieWithASmile.mp3',
    'Cinta tidak berupa tatapan satu sama lain, tetapi memandang ke luar bersama ke arah yang sama.',
    '[{"icon":"clock","text":"Mohon hadir 15 menit sebelum acara dimulai"},{"icon":"dress","text":"Dress code: Formal / Batik Elegan"}]',
    '[{"year":"2021","title":"Pertama Bertemu","text":"Dipertemukan dalam sebuah proyek kolaborasi di Jakarta."},{"year":"2024","title":"Lamaran","text":"Dihadiri keluarga tercinta dalam suasana hangat."}]'
  ),
  (
    'demo-classic', 'FLX-DEMO-002', 'published', 'exclusive', 'classic', 'emerald', false, now() + interval '365 days',
    'Ayu', 'Ayu Lestari, S.Ked.', 'Raden Suryo', 'Dewi Kartika', 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=600',
    'Bagas', 'Bagas Prasetyo, M.B.A.', 'Haryanto Kusuma', 'Endang Sri', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600',
    'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1200',
    (current_date + 45), '09:00', 'Pendopo Agung Royal Ambarrukmo, Yogyakarta', 'https://maps.google.com',
    (current_date + 45), '12:00', 'Kasultanan Ballroom, Yogyakarta', 'https://maps.google.com',
    'Jl. Malioboro No. 45, Yogyakarta 55271', '/music/AThousandYears.mp3',
    'Di antara tanda-tanda kebesaran-Nya ialah Dia menciptakan pasangan-pasangan untukmu agar kamu merasa tenteram kepadanya.',
    '[{"icon":"clock","text":"Acara dimulai tepat waktu pukul 09.00 WIB"},{"icon":"dress","text":"Busana: Kebaya / Batik Tradisional"}]',
    '[{"year":"2020","title":"Kampus Biru","text":"Kisah bermula dari pertemuan singkat di perpustakaan."},{"year":"2024","title":"Restu Keluarga","text":"Dua keluarga bersatu merestui niat suci kami."}]'
  ),
  (
    'demo-botanical', 'FLX-DEMO-003', 'published', 'premium', 'botanical', 'sage', false, now() + interval '180 days',
    'Nadia', 'Nadia Larasati, S.Ars.', 'Agus Salim', 'Maya Sari', 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=600',
    'Dimas', 'Dimas Anggara, S.T.', 'Taufik Hidayat', 'Lestari Putri', 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=600',
    'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=1200',
    (current_date + 45), '09:30', 'Taman Botani, Bogor', 'https://maps.google.com',
    (current_date + 45), '12:30', 'Glasshouse Conservatory, Sentul', 'https://maps.google.com',
    NULL, '/music/LaguPernikahanKita.mp3',
    'Seperti akar yang saling menguatkan dalam diam, cinta tumbuh menjadi rumah yang teduh.',
    '[{"icon":"dress","text":"Garden Attire: Sage, Cream, atau Earth Tones"},{"icon":"clock","text":"Pintu taman dibuka 20 menit sebelum akad"}]',
    '[{"year":"2021","title":"Pameran Arsitektur","text":"Bertemu saat mendiskusikan desain ruang terbuka hijau."},{"year":"2024","title":"Taman Hutan Kota","text":"Berjanji tumbuh bersama di setiap musim."}]'
  ),
  (
    'demo-modern', 'FLX-DEMO-004', 'published', 'exclusive', 'modern', 'amber', false, now() + interval '365 days',
    'Clara', 'Clara Wijaya, B.Des.', 'Anton Wijaya', 'Linda Tan', 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=600',
    'Kevin', 'Kevin Hartono, S.Kom.', 'David Hartono', 'Mei Ling', 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=600',
    'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=1200',
    (current_date + 45), '15:00', 'Glass House Courtyard, Bali', 'https://maps.google.com',
    (current_date + 45), '18:30', 'Cliffside Sunset Pavilion, Uluwatu, Bali', 'https://maps.google.com',
    'Jl. Pantai Indah No. 12, Jakarta Utara 14450', '/music/UntilIFoundYou.mp3',
    'Dua jiwa namun satu pikiran, dua hati namun satu detak.',
    '[{"icon":"dress","text":"Cocktail Attire / Earth Tones"},{"icon":"phone","text":"Unplugged ceremony during vows"}]',
    '[{"year":"2022","title":"First Coffee","text":"Met at a specialty coffee shop in Senopati."},{"year":"2024","title":"She Said Yes","text":"Proposed under the sunset sky in Bali."}]'
  ),
  (
    'demo-heritage', 'FLX-DEMO-005', 'published', 'exclusive', 'heritage', 'teak', false, now() + interval '365 days',
    'Sekar', 'Sekar Arum Kusuma, S.Sos.', 'K.R.T. Prawiro', 'R.Ay. Sekarwangi', 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=600',
    'Prabowo', 'Arya Prabowo, M.H.', 'Ir. Gunawan Santoso', 'Sri Rahayu', 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=600',
    'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=1200',
    (current_date + 45), '08:30', 'Dalem Pujokusuman, Yogyakarta', 'https://maps.google.com',
    (current_date + 45), '11:30', 'Pendopo Sasono Utomo, Solo', 'https://maps.google.com',
    'Jl. Diponegoro No. 21, Surakarta 57131', '/music/chrisye-untukmu.mp3',
    'Tresno jalaran soko kulino, mugi tansah pinaringan berkah lan katentreman.',
    '[{"icon":"dress","text":"Busana Adat / Batik Tulis / Kebaya"},{"icon":"clock","text":"Prosesi Panggih dimulai pukul 09.30 WIB"}]',
    '[{"year":"2019","title":"Pertemuan Pertama","text":"Berkenalan dalam acara pelestarian budaya di Surakarta."},{"year":"2025","title":"Srah-Srahan","text":"Keluarga besar berkumpul mengikat janji suci."}]'
  )
ON CONFLICT (slug) DO NOTHING;

-- Seed Reseller Awal
INSERT INTO resellers (name, code, commission_rate, status, whatsapp)
VALUES
  ('Zacky Partner', 'ZCKY10', 25000, 'Active', '6281299001122'),
  ('WO Berkah', 'WO-BRK', 30000, 'Active', '6285611223344')
ON CONFLICT (code) DO NOTHING;

-- Seed Rekening, Galeri & Buku Tamu untuk 5 Demo Publik (aman dijalankan ulang)
INSERT INTO bank_accounts (invitation_id, bank_name, account_number, account_name)
SELECT i.id, v.bank_name, v.account_number, v.account_name
FROM invitations i
JOIN (VALUES
  ('demo-luxury', 'BCA', '8820192837', 'Sarah Anderson'),
  ('demo-classic', 'BNI', '0448129012', 'Ayu Lestari'),
  ('demo-botanical', 'BCA', '7182901122', 'Nadia Larasati'),
  ('demo-modern', 'BCA', '5271908821', 'Clara Wijaya'),
  ('demo-heritage', 'Mandiri', '1370009911882', 'Sekar Arum')
) AS v(slug, bank_name, account_number, account_name) ON i.slug = v.slug
WHERE NOT EXISTS (SELECT 1 FROM bank_accounts b WHERE b.invitation_id = i.id);

INSERT INTO galleries (invitation_id, image_url, position)
SELECT i.id, v.image_url, v.position
FROM invitations i
JOIN (VALUES
  ('demo-luxury', 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800', 0),
  ('demo-luxury', 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=800', 1),
  ('demo-classic', 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=800', 0),
  ('demo-botanical', 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=800', 0),
  ('demo-botanical', 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=800', 1),
  ('demo-modern', 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=800', 0),
  ('demo-heritage', 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=800', 0)
) AS v(slug, image_url, position) ON i.slug = v.slug
WHERE NOT EXISTS (SELECT 1 FROM galleries g WHERE g.invitation_id = i.id);

INSERT INTO guestbook (invitation_id, nama, kehadiran, pesan)
SELECT i.id, v.nama, v.kehadiran, v.pesan
FROM invitations i
JOIN (VALUES
  ('demo-luxury', 'Raka Pratama', 'Hadir', 'Selamat menempuh hidup baru Sarah & Naufal!'),
  ('demo-classic', 'Dinda Kirana', 'Hadir', 'Bahagia selalu untuk Ayu dan Bagas!'),
  ('demo-botanical', 'Salsa Putri', 'Hadir', 'Selamat Nadia & Dimas, semoga langgeng hingga menua bersama!'),
  ('demo-modern', 'Michelle Tan', 'Hadir', 'Congrats Clara & Kevin! Wishing you a lifetime of love.'),
  ('demo-heritage', 'Raden Mas Bagus', 'Hadir', 'Nderek mangayubagya kagem Sekar lan Arya.')
) AS v(slug, nama, kehadiran, pesan) ON i.slug = v.slug
WHERE NOT EXISTS (SELECT 1 FROM guestbook gb WHERE gb.invitation_id = i.id);

