/**
 * 管理员相关的前端调用：登录、结算、对局统计。
 *
 * token 存在 localStorage，7 天过期（后端校验 exp）。
 * 管理员只有一个密码，见 api 的 ADMIN_PASSWORD secret。
 */

const API_BASE = (
  process.env.NEXT_PUBLIC_STATS_API_BASE ?? ''
).replace(/\/+$/, '');

const TOKEN_KEY = 'lol:admin-token:v1';

export const adminApiConfigured = API_BASE.length > 0;

export interface GameResult {
  sessionId: string;
  result: 'blue' | 'red' | null;
}

export interface GameStatsOverview {
  settledSessions: number;
  predict: {
    samples: number;
    hits: number;
    hitRate: number;
  };
  diffBuckets: { label: string; samples: number; blueWinRate: number }[];
}

export interface GameStatsPlayer {
  name: string;
  games: number;
  wins: number;
  winRate: number;
  avgWeightElo: number;
  streak: number;
  positions: {
    position: string;
    label: string;
    games: number;
    wins: number;
    winRate: number;
  }[];
}

export interface GameStatsPair {
  a: string;
  b: string;
  games: number;
  wins: number;
  winRate: number;
}

export interface GameStatsMatchup {
  position: string;
  a: string;
  b: string;
  games: number;
  aWins: number;
  aWinRate: number;
}

export interface GameStatsChampion {
  key: string;
  name: string;
  picks: number;
  wins: number;
  winRate: number;
  positions: { position: string; label: string; games: number; wins: number; winRate: number }[];
}

export interface GameStats {
  overview: GameStatsOverview;
  players: GameStatsPlayer[];
  matchups: GameStatsMatchup[];
  teammates: GameStatsPair[];
  opponents: GameStatsPair[];
  champions: GameStatsChampion[];
}

async function requestJson<T>(path: string, init?: RequestInit): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15_000);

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

// ---------- token ----------

export function readAdminToken(): string | null {
  if (typeof window === 'undefined') return null;

  try {
    const raw = window.localStorage.getItem(TOKEN_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw);

    if (typeof parsed.token !== 'string' || typeof parsed.exp !== 'number') return null;
    if (parsed.exp <= Date.now()) {
      window.localStorage.removeItem(TOKEN_KEY);
      return null;
    }

    return parsed.token;
  } catch {
    return null;
  }
}

function writeAdminToken(token: string, exp: number) {
  try {
    window.localStorage.setItem(TOKEN_KEY, JSON.stringify({ token, exp }));
  } catch {
    /* 隐私模式下写不进去就算了 */
  }
}

export function clearAdminToken() {
  try {
    window.localStorage.removeItem(TOKEN_KEY);
  } catch {
    /* 忽略 */
  }
}

// ---------- 接口 ----------

export async function adminLogin(password: string): Promise<boolean> {
  if (!adminApiConfigured) return false;

  try {
    const data = await requestJson<{ ok: boolean; token?: string; exp?: number }>(
      '/api/admin/login',
      {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ password }),
      }
    );

    if (!data.ok || !data.token || typeof data.exp !== 'number') return false;

    writeAdminToken(data.token, data.exp);
    return true;
  } catch {
    return false;
  }
}

export async function settleSession(
  sessionId: string,
  result: 'blue' | 'red' | null
): Promise<boolean> {
  const token = readAdminToken();
  if (!token || !adminApiConfigured) return false;

  try {
    await requestJson<{ ok: boolean }>('/api/admin/settle', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ sessionId, result }),
    });

    return true;
  } catch {
    return false;
  }
}

export async function fetchGameStats(
  gameMode: 'rift' | 'haidou' = 'rift'
): Promise<GameStats> {
  const data = await requestJson<{ ok: boolean } & GameStats>(
    `/api/game-stats?gameMode=${gameMode}`
  );

  return {
    overview: data.overview,
    players: data.players ?? [],
    matchups: data.matchups ?? [],
    teammates: data.teammates ?? [],
    opponents: data.opponents ?? [],
    champions: data.champions ?? [],
  };
}
