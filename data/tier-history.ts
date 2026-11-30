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
];

/** 档位序号（越大越强），用于判断是升级还是降级 */
const TIER_ORDER: TierKey[] = [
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
