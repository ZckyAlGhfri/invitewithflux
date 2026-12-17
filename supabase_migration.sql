-- ============================================================
-- FluxWedding Safe Schema Migration Script (Supabase PostgreSQL)
-- Jalankan script ini di Supabase SQL Editor setelah project aktif.
-- Aman dijalankan berulang kali (IF NOT EXISTS).
-- ============================================================

-- 1. Tambahan kolom order, referral, dan masa aktif pada tabel invitations
ALTER TABLE invitations ADD COLUMN IF NOT EXISTS order_code text;
ALTER TABLE invitations ADD COLUMN IF NOT EXISTS customer_name text;
ALTER TABLE invitations ADD COLUMN IF NOT EXISTS customer_whatsapp text;
ALTER TABLE invitations ADD COLUMN IF NOT EXISTS referral_code text;
ALTER TABLE invitations ADD COLUMN IF NOT EXISTS expires_at timestamptz;
ALTER TABLE invitations ADD COLUMN IF NOT EXISTS video_prewedding text;
ALTER TABLE invitations ADD COLUMN IF NOT EXISTS theme_color text DEFAULT 'gold';

-- 2. Tabel Reseller & Afiliasi
CREATE TABLE IF NOT EXISTS resellers (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL,
  code text UNIQUE NOT NULL,
  commission_rate integer DEFAULT 20000,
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
