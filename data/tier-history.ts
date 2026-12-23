import type { Position, TierKey } from './players';

/**
 * 升降级历史。
 *
 * 每次调整某个玩家某个位置的档位，就在这里追加一条（最新的放最前面）。
 * 页面底部「📈 升降级历史」会按日期分组展示，升级绿色 ↑、降级红色 ↓。
 */
export interface TierChange {
  /** YYYY-MM-DD */
  date: string;
  player: string;
  position: Position;
  from: TierKey;
  to: TierKey;
  /** 备注（可选），例如 送包客服 */
  note?: string;
}

export const TIER_HISTORY: TierChange[] = [
  // 2026-12-21
  {
    date: '2026-12-21',
    player: '临江边',
    position: 'jungle',
    from: 'renji',
    to: 'songbaoxianren',
    note: '送包仙人',
  },
  {
    date: '2026-12-21',
    player: '临江边',
    position: 'mid',
    from: 'renji',
    to: 'songbaoxianren',
    note: '送包仙人',
  },
  {
    date: '2026-12-21',
    player: '孤独娱乐',
    position: 'mid',
    from: 'npc',
    to: 'lawanle',
  },
  {
    date: '2026-12-21',
    player: '待到山花烂漫时',
    position: 'adc',
    from: 'renshangren',
    to: 'npc',
  },

  // v2.3 · 2026-12-08
  {
    date: '2026-12-08',
    player: '万一赢了呢',
    position: 'jungle',
    from: 'npc',
    to: 'dingji',
    note: '牛至',
  },
  {
    date: '2026-12-08',
    player: '吕庚辰',
    position: 'support',
    from: 'renshangren',
    to: 'dingji',
    note: '辰',
  },
  {
    date: '2026-12-08',
    player: '你的笑点好低',
    position: 'top',
    from: 'renshangren',
    to: 'dingji',
    note: '卢超',
  },
  {
    date: '2026-12-08',
    player: '你的笑点好低',
    position: 'mid',
    from: 'renshangren',
    to: 'dingji',
    note: '卢超',
  },
  {
    date: '2026-12-08',
    player: '夜行少女',
    position: 'top',
    from: 'dingji',
    to: 'hang',
  },
  {
    date: '2026-12-08',
    player: '青衫持刹那',
    position: 'top',
    from: 'npc',
    to: 'renshangren',
  },
  {
    date: '2026-12-08',
    player: '青衫持刹那',
    position: 'mid',
    from: 'npc',
    to: 'renshangren',
  },
  {
    date: '2026-12-08',
    player: '孤独娱乐',
    position: 'mid',
    from: 'renshangren',
    to: 'npc',
  },
  {
    date: '2026-12-08',
    player: '待到山花烂漫时',
    position: 'top',
    from: 'npc',
    to: 'lawanle',
  },

  // v2.1 · 2026-11-30
  {
    date: '2026-11-30',
    player: '临江边',
    position: 'jungle',
    from: 'lawanle',
    to: 'renji',
    note: '送包客服',
  },
  {
    date: '2026-11-30',
    player: '临江边',
    position: 'adc',
    from: 'lawanle',
    to: 'renji',
    note: '送包客服',
  },

  // v1.8.2 · 2026-11-27
  {
    date: '2026-11-27',
    player: '夜行少女',
    position: 'top',
    from: 'renshangren',
    to: 'dingji',
  },
  {
    date: '2026-11-27',
    player: '孤独娱乐',
    position: 'top',
    from: 'renshangren',
    to: 'npc',
  },
  {
    date: '2026-11-27',
    player: '10子',
    position: 'adc',
    from: 'npc',
    to: 'lawanle',
  },
  {
    date: '2026-11-27',
    player: '万一赢了呢',
    position: 'support',
    from: 'renshangren',
    to: 'npc',
  },

  // v1.7.2 · 2026-10-21
  {
    date: '2026-10-21',
    player: '夜行少女',
    position: 'jungle',
    from: 'lawanle',
    to: 'renshangren',
  },
  {
    date: '2026-10-21',
    player: '夜行少女',
    position: 'mid',
    from: 'renshangren',
    to: 'dingji',
  },
  {
    date: '2026-10-21',
    player: '青衫持刹那',
    position: 'mid',
    from: 'renshangren',
    to: 'npc',
  },
  {
    date: '2026-10-21',
    player: '青衫持刹那',
    position: 'adc',
    from: 'renshangren',
    to: 'dingji',
  },
  {
    date: '2026-10-21',
    player: '孤独娱乐',
    position: 'top',
    from: 'npc',
    to: 'renshangren',
  },
  {
    date: '2026-10-21',
    player: '孤独娱乐',
    position: 'support',
    from: 'npc',
    to: 'renshangren',
  },
  {
    date: '2026-10-21',
    player: '许天麒',
    position: 'jungle',
    from: 'lawanle',
    to: 'renshangren',
  },
  {
    date: '2026-10-21',
    player: '你会等待还是离开',
    position: 'mid',
    from: 'dingji',
    to: 'npc',
    note: '与打野档位互换',
  },
  {
    date: '2026-10-21',
    player: '你会等待还是离开',
    position: 'jungle',
    from: 'npc',
    to: 'dingji',
    note: '与中单档位互换',
  },
];

/** 档位序号（越大越强），用于判断是升级还是降级 */
const TIER_ORDER: TierKey[] = [
  'songbaoxianren',
  'renji',
  'lawanle',
  'npc',
  'renshangren',
  'dingji',
  'hang',
  'hangbaole',
];

export function isUpgrade(from: TierKey, to: TierKey): boolean {
  return TIER_ORDER.indexOf(to) > TIER_ORDER.indexOf(from);
}

/**
 * 海斗专属升降级历史（不绑定位置）。
 * 以后调整某位玩家的海斗评级（haidouTier）时，在这里追加记录即可。
 */
export interface HaidouTierChange {
  /** YYYY-MM-DD */
  date: string;
  player: string;
  from: TierKey;
  to: TierKey;
  note?: string;
}

export const HAIDOU_TIER_HISTORY: HaidouTierChange[] = [];
