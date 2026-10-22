/**
 * 战绩后端的唯一访问入口。
 *
 * 前端其它地方一律不要直接 fetch 后端地址，都走这里，
 * 方便以后换域名 / 加缓存 / 加鉴权。
 *
 * 后端地址通过构建时环境变量注入：
 *   NEXT_PUBLIC_STATS_API_BASE=https://lol-stats-api.xxx.workers.dev
 */
const RAW_BASE = process.env.NEXT_PUBLIC_STATS_API_BASE ?? '';

export const STATS_API_BASE = RAW_BASE.replace(/\/+$/, '');

export const statsApiConfigured = STATS_API_BASE.length > 0;

export interface PlayerStat {
  playerName: string;
  games: number;
  wins: number;
  losses: number;
  winRate: number;
  avgKills: number;
  avgDeaths: number;
  avgAssists: number;
  avgKda: number;
  avgCs: number;
  avgCsPerMin: number;
  avgDamage: number;
  avgVision: number;
}

export interface MatchSummary {
  id: string;
  queue_id: number;
  mode: string | null;
  patch: string | null;
  played_at: string;
  duration_sec: number;
  winning_team: number;
  player_count: number;
}

export interface PlayerStatsResponse {
  totalMatches: number;
  players: PlayerStat[];
}

async function requestJson<T>(path: string): Promise<T> {
  if (!statsApiConfigured) {
    throw new Error('还没有配置战绩后端地址（NEXT_PUBLIC_STATS_API_BASE）');
  }

  const res = await fetch(`${STATS_API_BASE}${path}`, {
    headers: { accept: 'application/json' },
    cache: 'no-store',
  });

  const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };

  if (!res.ok || data.ok === false) {
    throw new Error(data.error ?? `请求战绩后端失败（HTTP ${res.status}）`);
  }

  return data as T;
}

export async function fetchPlayerStats(): Promise<PlayerStatsResponse> {
  const data = await requestJson<PlayerStatsResponse & { ok: boolean }>('/api/stats/players');

  return {
    totalMatches: data.totalMatches ?? 0,
    players: data.players ?? [],
  };
}

export interface MatchDetailRow {
  id: string;
  queue_id: number;
  mode: string | null;
  patch: string | null;
  played_at: string;
  duration_sec: number;
  winning_team: number;
  bans_json: string | null;
}

export interface MatchParticipant {
  summoner_name: string;
  player_name: string;
  team_id: number;
  position: string | null;
  champion_id: number | null;
  champion_name: string | null;
  win: number;
  kills: number;
  deaths: number;
  assists: number;
  cs: number;
  gold: number;
  damage_to_champions: number;
  damage_taken: number;
  vision_score: number;
  wards_placed: number;
  wards_killed: number;
  items_json: string | null;
  spells_json: string | null;
  perks_json: string | null;
  badges_json: string | null;
}

export interface MatchDetail {
  match: MatchDetailRow;
  participants: MatchParticipant[];
}

export async function fetchMatchDetail(id: string): Promise<MatchDetail> {
  const data = await requestJson<{
    ok: boolean;
    match: MatchDetailRow;
    participants: MatchParticipant[];
  }>(`/api/matches/${encodeURIComponent(id)}`);

  return { match: data.match, participants: data.participants ?? [] };
}

export interface MatchPage {
  matches: MatchSummary[];
  total: number;
  limit: number;
  offset: number;
}

export async function fetchRecentMatches(limit = 20, offset = 0): Promise<MatchPage> {
  const data = await requestJson<{
    ok: boolean;
    matches: MatchSummary[];
    total?: number;
  }>(`/api/matches?limit=${limit}&offset=${offset}`);

  return {
    matches: data.matches ?? [],
    total: data.total ?? (data.matches ?? []).length,
    limit,
    offset,
  };
}
