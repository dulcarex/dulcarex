CREATE TABLE IF NOT EXISTS media_entries (
  id BIGSERIAL PRIMARY KEY,
  tmdb_id BIGINT NOT NULL,
  media_type TEXT NOT NULL CHECK (media_type IN ('movie', 'tv')),
  title TEXT NOT NULL,
  release_year INTEGER,
  poster_path TEXT,
  overview TEXT,
  status TEXT NOT NULL DEFAULT 'watchlist' CHECK (status IN ('watched', 'watching', 'watchlist', 'dropped')),
  enjoyment INTEGER CHECK (enjoyment BETWEEN 0 AND 6),
  score NUMERIC(3,1) CHECK (score BETWEEN 0 AND 10),
  comments TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (tmdb_id, media_type)
);
CREATE INDEX IF NOT EXISTS media_entries_created_at_idx ON media_entries (created_at DESC);
