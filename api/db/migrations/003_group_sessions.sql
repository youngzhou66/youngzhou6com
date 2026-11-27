-- 003：分组（摇骰子）记录
--
-- 之前分组历史只存在发起者浏览器里（localStorage），别人看不到。
-- 这里改成服务端存一份，页面底部的「摇骰子记录」直接读它，
-- 所有访问者看到的是同一份数据。

CREATE TABLE IF NOT EXISTS group_sessions (
  id          TEXT PRIMARY KEY,      -- 前端生成的时间戳，重复提交会被忽略
  created_at  TEXT NOT NULL,
  mode        TEXT NOT NULL,         -- balanced / random
  threshold   REAL NOT NULL DEFAULT 0.1,
  diff        REAL NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS group_entries (
  session_id   TEXT NOT NULL,
  player_name  TEXT NOT NULL,
  position     TEXT NOT NULL,
  tier         TEXT NOT NULL,
  weight_elo   REAL NOT NULL,
  team_id      INTEGER NOT NULL      -- 100 蓝 / 200 红
);

CREATE INDEX IF NOT EXISTS idx_group_sessions_created ON group_sessions (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_group_entries_player ON group_entries (player_name);
CREATE INDEX IF NOT EXISTS idx_group_entries_session ON group_entries (session_id);
