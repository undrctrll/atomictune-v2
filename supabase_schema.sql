-- Buat tabel 'films'
CREATE TABLE films (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  genre TEXT NOT NULL,
  rating NUMERIC NOT NULL,
  description TEXT NOT NULL,
  poster TEXT NOT NULL,
  trailer_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Mengizinkan pembacaan publik secara bebas (Read)
-- Tapi membatasi penambahan/pengubahan (Write/Update/Delete)
ALTER TABLE films ENABLE ROW LEVEL SECURITY;

-- Siapa pun boleh melihat daftar film
CREATE POLICY "Public profiles are viewable by everyone."
  ON films FOR SELECT
  USING ( true );

-- PENTING: Untuk kemudahan selama masa testing dan pengujian,
-- Kebijakan di bawah ini mengizinkan SIAPA SAJA untuk menambah/mengedit/menghapus.
-- Di sistem produksi (*production*), pastikan hanya Admin yang boleh Insert/Update/Delete!
CREATE POLICY "Semua user boleh Insert rilis Beta"
  ON films FOR INSERT
  WITH CHECK ( true );

CREATE POLICY "Semua user boleh Update rilis Beta"
  ON films FOR UPDATE
  WITH CHECK ( true );

CREATE POLICY "Semua user boleh Delete rilis Beta"
  ON films FOR DELETE
  USING ( true );

-- Memasukkan data awal dummy (Sesuai dengan isi file src/data/films.ts saat ini)
INSERT INTO films (title, genre, rating, description, poster, trailer_url) VALUES
  ('The Super Mario Bros.', 'Animation, Adventure, Comedy', 7.5, 'A plumber named Mario travels through an underground labyrinth with his brother, Luigi, trying to save a captured princess.', 'https://image.tmdb.org/t/p/w500/qNBAXBIQlnO111Z0M2oX730K74B.jpg', 'https://www.youtube.com/watch?v=RjNcTBXTk4I'),
  ('Spider-Man: Across the Spider-Verse', 'Animation, Action, Adventure', 8.9, 'Miles Morales catapults across the Multiverse, where he encounters a team of Spider-People charged with protecting its very existence.', 'https://image.tmdb.org/t/p/w500/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg', 'https://www.youtube.com/watch?v=shW9i6k8cB0'),
  ('Inside Out', 'Animation, Family, Comedy', 8.0, 'After young Riley is uprooted from her Midwest life and moved to San Francisco, her emotions - Joy, Fear, Anger, Disgust and Sadness - conflict on how best to navigate a new city, house, and school.', 'https://image.tmdb.org/t/p/w500/2teE1qV1mGgZNbF1v7Z1hC02D3w.jpg', 'https://www.youtube.com/watch?v=yRUAzGQ3nSY'),
  ('Coco', 'Animation, Family, Fantasy', 8.4, 'Despite his family''s baffling generations-old ban on music, Miguel dreams of becoming an accomplished musician like his idol, Ernesto de la Cruz.', 'https://image.tmdb.org/t/p/w500/gGEsBPAijhVUFoiNptOQqwX4PbND.jpg', 'https://www.youtube.com/watch?v=Rvr68u6k5sI'),
  ('Monsters, Inc.', 'Animation, Adventure, Comedy', 8.1, 'In order to power the city, monsters have to scare children so that they scream. However, the children are actually considered toxic.', 'https://i.pinimg.com/564x/ca/50/b3/ca50b39d8ed57720459e9d3004d85ff1.jpg', 'https://www.youtube.com/watch?v=CGbgaHoapFM'),
  ('A Bug''s Life', 'Animation, Adventure, Comedy', 7.2, 'A misfit ant, looking for warriors to save his colony from greedy grasshoppers, recruits a group of bugs that turn out to be circus performers.', 'https://i.ebayimg.com/images/g/FDoAAOSwc15eeS8H/s-l1200.jpg', 'https://www.youtube.com/watch?v=mE35XQFxbeo');
