-- ============================================================
-- Migration: Tabel tambahan untuk Contact & Newsletter
-- Jalankan query ini di Supabase SQL Editor
-- ============================================================

-- 1. Tabel Contact Messages
CREATE TABLE IF NOT EXISTS contacts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can insert contacts"
  ON contacts FOR INSERT
  WITH CHECK ( true );

CREATE POLICY "Only authenticated can view contacts"
  ON contacts FOR SELECT
  USING ( auth.role() = 'authenticated' );

-- 2. Tabel Newsletter Subscribers
CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can subscribe to newsletter"
  ON newsletter_subscribers FOR INSERT
  WITH CHECK ( true );

-- 3. Tambahkan kolom trailer_url jika belum ada
ALTER TABLE films ADD COLUMN IF NOT EXISTS trailer_url TEXT;
