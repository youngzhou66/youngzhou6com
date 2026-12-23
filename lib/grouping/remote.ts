/**
 * 分组记录的服务端读写。
 *
 * 与 `./history`（localStorage 版本）的区别：
 * - history 只存在当前浏览器，用于"我自己的历史"
 * - 这里走 Cloudflare Worker，存一份公共记录，页面底部的「摇骰子记录」读它，
 *   所有人看到的是同一份数据
 *
 * 上报失败不影响分组本身（fire-and-forget），只是这条记录不进公共历史。
 */

import type { Position, TierKey } from '@/data/players';
import type { GameMode } from './haidou';
import type { SortMode } from './types';

export type { GameMode };

const API_BASE = (
  process.env.NEXT_PUBLIC_STATS_API_BASE ?? ''
).replace(/\/+$/, '');

export const diceApiConfigured = API_BASE.length > 0;

export interface DiceChampion {
  key: string;
  name: string;
}

export interface DiceEntry {
  name: string;
  position: Position | 'any';
  tier: TierKey;
  weightElo: number;
  /** 这次分组抽到的英雄 */
  champions: DiceChampion[];
}

export interface DiceSession {
  id: string;
  createdAt: string;
  gameMode?: GameMode;
  mode: SortMode;
  threshold: number;
  diff: number;
  /** true 表示这条是「重新抽英雄」产生的 */
  isReroll: boolean;
  /** 'blue' / 'red' / null（未结算） */
  result: 'blue' | 'red' | null;
  settledAt: string | null;
  note: string | null;
  blue: DiceEntry[];
  red: DiceEntry[];
}

export interface DiceSessionPage {
  sessions: DiceSession[];
  total: number;
  limit: number;
  offset: number;
}

export interface DicePositionStat {
  name: string;
  total: number;
  counts: Record<Position, number>;
}

async function requestJson<T>(path: string, init?: RequestInit): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12_000);

  try {
    const response = await fetch(`${API_BASE}${path}`, {
      ...init,
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    return (await response.json()) as T;
  } finally {
    clearTimeout(timer);
  }
}

/** 上报一次分组结果；失败返回 false，调用方不需要处理异常 */
export async function postGroupSession(payload: {
  createdAt: string;
  gameMode?: GameMode;
  mode: SortMode;
  threshold: number;
  diff: number;
  blue: DiceEntry[];
  red: DiceEntry[];
  isReroll?: boolean;
}): Promise<string | null> {
  if (!diceApiConfigured) return null;

  try {
    const data = await requestJson<{ ok: boolean; id?: string }>('/api/group-sessions', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload),
    });

    return data.id ?? null;
  } catch {
    return null;
  }
}

export async function fetchGroupSessions(
  limit = 20,
  offset = 0,
  filter: 'settled' | 'pending' | 'all' = 'settled',
  gameMode: GameMode = 'rift'
): Promise<DiceSessionPage> {
  const data = await requestJson<{
    ok: boolean;
    sessions?: DiceSession[];
    total?: number;
  }>(`/api/group-sessions?limit=${limit}&offset=${offset}&filter=${filter}&gameMode=${gameMode}`);

  return {
    sessions: data.sessions ?? [],
    total: data.total ?? (data.sessions ?? []).length,
    limit,
    offset,
  };
}

export async function fetchGroupStats(
  limit = 0,
  filter: 'settled' | 'pending' | 'all' = 'settled',
  gameMode: GameMode = 'rift'
): Promise<{ players: DicePositionStat[]; limit: number }> {
  const data = await requestJson<{
    ok: boolean;
    players?: DicePositionStat[];
    limit?: number;
  }>(`/api/group-stats?limit=${limit}&filter=${filter}&gameMode=${gameMode}`);

  return { players: data.players ?? [], limit: data.limit ?? limit };
}
export interface ChampionPickStat {
  key: string;
  name: string;
  picks: number;
  sessions: number;
  players: number;
}

export async function fetchChampionStats(
  limit = 0,
  filter: 'settled' | 'pending' | 'all' = 'settled',
  gameMode: GameMode = 'rift'
): Promise<ChampionPickStat[]> {
  const data = await requestJson<{
    ok: boolean;
    champions?: ChampionPickStat[];
  }>(`/api/champion-stats?limit=${limit}&filter=${filter}&gameMode=${gameMode}`);

  return data.champions ?? [];
}