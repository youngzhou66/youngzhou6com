-- 006：抽签的结算结果（一场抽签对应一场对局）
--
-- result IS NULL      抽了没打 / 还没结算
-- result = 'blue'     蓝队赢
-- result = 'red'      红队赢
--
-- 统计时用 result IS NOT NULL 过滤，「抽签数据」和「对局数据」天然分开。

ALTER TABLE group_sessions ADD COLUMN result TEXT;
ALTER TABLE group_sessions ADD COLUMN settled_at TEXT;
ALTER TABLE group_sessions ADD COLUMN note TEXT;
