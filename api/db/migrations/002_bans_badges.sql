-- 002：对局详情展示用的两个字段
--   matches.bans_json        双方 BAN 列表 [{ teamId, championId, pickTurn }]
--   participants.badges_json 表现徽章 ["kill3","kill4","kill5","god",...]
--
-- 执行：npx wrangler d1 execute lol-stats --remote --file=./db/migrations/002_bans_badges.sql

ALTER TABLE matches ADD COLUMN bans_json TEXT;
ALTER TABLE participants ADD COLUMN badges_json TEXT;
