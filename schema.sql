-- Cloudflare D1 Schema for Cùng Bé Khám Phá 2.1
-- Run: npx wrangler d1 execute games-for-kids-db --remote --yes --file=schema.sql

CREATE TABLE IF NOT EXISTS families (
  family_key TEXT PRIMARY KEY,
  state_json TEXT NOT NULL,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS children (
  family_key TEXT NOT NULL,
  id TEXT NOT NULL,
  name TEXT NOT NULL,
  birth_date TEXT,
  age_mode TEXT NOT NULL DEFAULT 'month',
  age_value INTEGER NOT NULL DEFAULT 14,
  auto_age INTEGER NOT NULL DEFAULT 1,
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (family_key, id),
  FOREIGN KEY (family_key) REFERENCES families(family_key) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS played_games (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  family_key TEXT NOT NULL,
  child_id TEXT NOT NULL,
  game_id TEXT NOT NULL,
  played_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE(family_key, child_id, game_id),
  FOREIGN KEY (family_key) REFERENCES families(family_key) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS journal_entries (
  family_key TEXT NOT NULL,
  id TEXT NOT NULL,
  child_id TEXT NOT NULL,
  entry_date TEXT NOT NULL,
  game_title TEXT,
  note_text TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (family_key, id),
  FOREIGN KEY (family_key) REFERENCES families(family_key) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_children_family ON children(family_key);
CREATE INDEX IF NOT EXISTS idx_played_child ON played_games(family_key, child_id);
CREATE INDEX IF NOT EXISTS idx_journal_child ON journal_entries(family_key, child_id);
