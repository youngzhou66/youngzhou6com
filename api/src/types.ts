export interface Env {
  DB: D1Database;
  /** 上传密钥，通过 `wrangler secret put UPLOAD_KEY` 设置 */
  UPLOAD_KEY: string;
  /** 管理员密码，通过 `wrangler secret put ADMIN_PASSWORD` 设置 */
  ADMIN_PASSWORD?: string;
  /** 允许的跨域来源，逗号分隔 */
  ALLOWED_ORIGINS: string;
}

export interface ParticipantPayload {
  summonerName: string;
  playerName: string;
  teamId: number;
  position?: string;
  championId?: number;
  championName?: string;
  win: boolean;
  kills: number;
  deaths: number;
  assists: number;
  cs: number;
  gold: number;
  damageToChampions: number;
  damageTaken: number;
  visionScore: number;
  wardsPlaced: number;
  wardsKilled: number;
  items?: number[];
  spells?: number[];
  perks?: unknown;
  /** 表现徽章：kill3 / kill4 / kill5 / god / ... */
  badges?: string[];
}

export interface BanEntry {
  teamId: number;
  championId: number;
  pickTurn?: number;
}

export interface MatchPayload {
  gameId: number | string;
  queueId: number;
  mode?: string;
  patch?: string;
  /** ISO 时间字符串 */
  playedAt: string;
  durationSec: number;
  winningTeam: number;
  uploadedBy?: string;
  bans?: BanEntry[];
  participants: ParticipantPayload[];
}
