-- ============================================================
-- FluxWedding Safe Schema Migration Script (Supabase PostgreSQL)
-- Jalankan script ini di Supabase SQL Editor setelah project aktif.
-- Aman dijalankan berulang kali (IF NOT EXISTS).
-- ============================================================

-- 1. Tambahan kolom order, referral, kado, portofolio & masa aktif pada tabel invitations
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

-- 2. Tabel Reseller & Afiliasi
CREATE TABLE IF NOT EXISTS resellers (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL,
  code text UNIQUE NOT NULL,
  commission_rate integer DEFAULT 25000,
  status text DEFAULT 'Active',
  whatsapp text,
  created_at timestamptz DEFAULT now()
);

-- 3. Tabel Pengaturan Template (Aktif/Nonaktif & Mapping Tier)
CREATE TABLE IF NOT EXISTS template_settings (
  theme_id text PRIMARY KEY,
  min_tier text NOT NULL DEFAULT 'basic',
  is_active boolean DEFAULT true,
  custom_description text,
  updated_at timestamptz DEFAULT now()
);

-- 4. Pastikan seluruh 10 tema terdaftar (aman dijalankan ulang)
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
