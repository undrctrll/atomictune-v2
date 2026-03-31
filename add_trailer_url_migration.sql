-- ============================================================
-- Migration: Menambahkan kolom trailer_url ke tabel films
-- Jalankan query ini di Supabase SQL Editor
-- ============================================================

-- 1. Tambahkan kolom trailer_url
ALTER TABLE films ADD COLUMN IF NOT EXISTS trailer_url TEXT;

-- 2. Update data yang sudah ada dengan URL trailer YouTube (yang sudah diverifikasi bisa di-embed)
UPDATE films SET trailer_url = 'https://www.youtube.com/watch?v=RjNcTBXTk4I' WHERE title = 'The Super Mario Bros.';
UPDATE films SET trailer_url = 'https://www.youtube.com/watch?v=shW9i6k8cB0' WHERE title = 'Spider-Man: Across the Spider-Verse';
UPDATE films SET trailer_url = 'https://www.youtube.com/watch?v=yRUAzGQ3nSY' WHERE title = 'Inside Out';
UPDATE films SET trailer_url = 'https://www.youtube.com/watch?v=Rvr68u6k5sI' WHERE title = 'Coco';
UPDATE films SET trailer_url = 'https://www.youtube.com/watch?v=CGbgaHoapFM' WHERE title = 'Monsters, Inc.';
UPDATE films SET trailer_url = 'https://www.youtube.com/watch?v=mE35XQFxbeo' WHERE title ILIKE '%Bug%Life%';
