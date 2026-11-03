/**
 * 分组历史（只存本浏览器，localStorage）。
 *
 * 目的：有人质疑"我怎么老是同一个位置"时，可以直接翻记录核对，
 * 而不是靠记忆吵。所以除了原始阵容，还提供按人统计的位置分布。
 *
 * 设计取舍：
 * - 只存必要字段（时间、模式、10 人位置与档位、双方 ELO、分差），不存英雄，
 *   50 条大约 40KB，离 localStorage 上限很远。
 * - 读回的数据一律当不可信输入校验，避免旧版本/手改数据把页面搞崩。
 */

import type { Position, TierKey } from '@/data/players';
import type { SortMode } from './types';

export const GROUP_HISTORY_STORAGE_KEY = 'lol:group-history:v1';
export const MAX_HISTORY_ENTRIES = 50;

export interface HistoryPlayer {
  name: string;
  position: Position;
  tier: TierKey;
  weightedElo: number;
}

export interface GroupHistoryEntry {
  /** 生成时间（毫秒时间戳） */
  id: number;
  mode: SortMode;
  threshold: number;
  /** 双方加权总分差（0 表示完美五五开） */
  diff: number;
  blue: HistoryPlayer[];
  red: HistoryPlayer[];
}

const POSITION_SET = new Set<Position>([
  'top',
  'jungle',
  'mid',
  'adc',
  'support',
]);

function readStorage(key: string): string | null {
  if (typeof window === 'undefined') return null;

  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key: string, value: string): boolean {
  if (typeof window === 'undefined') return false;

  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

function isHistoryPlayer(value: unknown): value is HistoryPlayer {
  if (!value || typeof value !== 'object') return false;

  const item = value as Record<string, unknown>;

  return (
    typeof item.name === 'string' &&
    item.name.length > 0 &&
    typeof item.position === 'string' &&
    POSITION_SET.has(item.position as Position) &&
    typeof item.tier === 'string' &&
    typeof item.weightedElo === 'number' &&
    Number.isFinite(item.weightedElo)
  );
}

function parseEntry(value: unknown): GroupHistoryEntry | null {
  if (!value || typeof value !== 'object') return null;

  const item = value as Record<string, unknown>;

  if (typeof item.id !== 'number' || !Number.isFinite(item.id)) return null;
  if (item.mode !== 'balanced' && item.mode !== 'random') return null;
  if (!Array.isArray(item.blue) || !Array.isArray(item.red)) return null;
  if (!item.blue.every(isHistoryPlayer) || !item.red.every(isHistoryPlayer)) {
    return null;
  }
  if (item.blue.length === 0 || item.red.length === 0) return null;

  return {
    id: item.id,
    mode: item.mode,
    threshold: typeof item.threshold === 'number' ? item.threshold : 0.1,
    diff: typeof item.diff === 'number' && Number.isFinite(item.diff) ? item.diff : 0,
    blue: item.blue,
    red: item.red,
  };
}

/** 读取历史（新的在前） */
export function readGroupHistory(): GroupHistoryEntry[] {
  const raw = readStorage(GROUP_HISTORY_STORAGE_KEY);
  if (!raw) return [];

  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    return parsed
      .map(parseEntry)
      .filter((entry): entry is GroupHistoryEntry => entry !== null)
      .slice(0, MAX_HISTORY_ENTRIES);
  } catch {
    return [];
  }
}

/** 追加一条记录，超过上限时丢弃最旧的 */
export function appendGroupHistory(
  entry: Omit<GroupHistoryEntry, 'id'>
): GroupHistoryEntry[] {
  const next: GroupHistoryEntry[] = [
    { ...entry, id: Date.now() },
    ...readGroupHistory(),
  ].slice(0, MAX_HISTORY_ENTRIES);

  writeStorage(GROUP_HISTORY_STORAGE_KEY, JSON.stringify(next));
  return next;
}

export function clearGroupHistory(): void {
  writeStorage(GROUP_HISTORY_STORAGE_KEY, '[]');
}

export interface PositionStat {
  name: string;
  total: number;
  counts: Record<Position, number>;
}

/**
 * 按人统计位置分布。
 * @param limit 只看最近 N 次（默认全部）
 */
export function buildPositionStats(
  history: GroupHistoryEntry[],
  limit = MAX_HISTORY_ENTRIES
): PositionStat[] {
  const map = new Map<string, PositionStat>();
  const entries = history.slice(0, limit);

  for (const entry of entries) {
    for (const player of [...entry.blue, ...entry.red]) {
      let stat = map.get(player.name);

      if (!stat) {
        stat = {
          name: player.name,
          total: 0,
          counts: { top: 0, jungle: 0, mid: 0, adc: 0, support: 0 },
        };
        map.set(player.name, stat);
      }

      stat.total += 1;
      stat.counts[player.position] += 1;
    }
  }

  return [...map.values()].sort((a, b) => b.total - a.total);
}
