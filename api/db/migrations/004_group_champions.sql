-- 004：分组里的英雄记录
--
-- 每次分组除了记每个人打什么位置，还要记抽到了哪些英雄，
-- 这样才能统计"某个英雄被抽到过几次"。

CREATE TABLE IF NOT EXISTS group_champions (
  session_id      TEXT NOT NULL,
  player_name     TEXT NOT NULL,
  champion_key    TEXT NOT NULL,
  champion_name   TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_group_champions_name ON group_champions (champion_name);
CREATE INDEX IF NOT EXISTS idx_group_champions_session ON group_champions (session_id);
