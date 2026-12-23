-- 007：支持多种游戏模式（峡谷 rift / 海斗 haidou）
--
-- 老数据自动归为 'rift'（峡谷 5v5），无需回填。
-- 海斗（haidou）没有位置，group_entries.position 约定存 'any'，无需改表结构。

ALTER TABLE group_sessions ADD COLUMN game_mode TEXT NOT NULL DEFAULT 'rift';

CREATE INDEX IF NOT EXISTS idx_group_sessions_mode_created
  ON group_sessions (game_mode, created_at DESC);
