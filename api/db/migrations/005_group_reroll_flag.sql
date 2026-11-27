-- 005：区分「首次分组」和「重新抽英雄」
--
-- 重新抽英雄会新增一条记录（位置/队伍不变、只有英雄不同），
-- 加这个标记让页面能显示「重抽」，避免看起来像重复记录。

ALTER TABLE group_sessions ADD COLUMN is_reroll INTEGER NOT NULL DEFAULT 0;
