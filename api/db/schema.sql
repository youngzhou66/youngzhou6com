-- 内战战绩库（Cloudflare D1 / SQLite）
-- 初始化：npx wrangler d1 execute lol-stats --remote --file=./db/schema.sql
--
-- 设计原则：先把原始数据存全，统计功能后面慢慢加
--   - matches      一局一行
--   - participants 一局十行（含召唤师名、站内玩家名、全部关键统计）
--   - raw_json     保留当时的完整明细，以后加统计字段不用重新抓历史数据

PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS matches (
  id            TEXT PRIMARY KEY,          -- 游戏内 gameId
  queue_id      INTEGER NOT NULL,          -- 0 = 自定义（内战）
  mode          TEXT,
  patch         TEXT,
  played_at     TEXT NOT NULL,             -- ISO 时间
  duration_sec  INTEGER NOT NULL,
  winning_team  INTEGER NOT NULL,          -- 100 / 200
  uploaded_by   TEXT,                      -- 报了谁（可选）
  raw_json      TEXT,                      -- 原始归一化 JSON（留档）
  bans_json     TEXT,                      -- 双方 BAN：[{teamId,championId,pickTurn}]
  created_at    TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_matches_played_at ON matches (played_at DESC);

CREATE TABLE IF NOT EXISTS participants (
  match_id            TEXT NOT NULL,
  summoner_name       TEXT NOT NULL,       -- 游戏里的召唤师名
  player_name         TEXT NOT NULL,       -- 站内玩家名（映射后的主键）
  team_id             INTEGER NOT NULL,
  position            TEXT,                -- TOP / JUNGLE / MID / BOTTOM / UTILITY
  champion_id         INTEGER,
  champion_name       TEXT,
  win                 INTEGER NOT NULL,    -- 0 / 1
  kills               INTEGER NOT NULL DEFAULT 0,
  deaths              INTEGER NOT NULL DEFAULT 0,
  assists             INTEGER NOT NULL DEFAULT 0,
  cs                  INTEGER NOT NULL DEFAULT 0,   -- 补刀 = 线上兵 + 野怪
  gold                INTEGER NOT NULL DEFAULT 0,
  damage_to_champions INTEGER NOT NULL DEFAULT 0,
  damage_taken        INTEGER NOT NULL DEFAULT 0,
  vision_score        INTEGER NOT NULL DEFAULT 0,
  wards_placed        INTEGER NOT NULL DEFAULT 0,
  wards_killed        INTEGER NOT NULL DEFAULT 0,
  items_json          TEXT,
  spells_json         TEXT,
  perks_json          TEXT,
  badges_json         TEXT,                  -- 表现徽章：kill3/kill4/kill5/god/...
  PRIMARY KEY (match_id, summoner_name),
  FOREIGN KEY (match_id) REFERENCES matches (id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_participants_player ON participants (player_name);
CREATE INDEX IF NOT EXISTS idx_participants_win ON participants (player_name, win);
