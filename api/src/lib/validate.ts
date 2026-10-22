import type { MatchPayload, ParticipantPayload } from '../types';

export type ValidationResult =
  | { ok: true; value: MatchPayload }
  | { ok: false; error: string };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function num(value: unknown, fallback = 0): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback;
}

function int(value: unknown): number {
  return Math.round(num(value, 0));
}

function str(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function optionalIntArray(value: unknown): number[] | undefined {
  if (!Array.isArray(value)) return undefined;
  return value.filter((item): item is number => typeof item === 'number');
}

/** 表现徽章白名单（与前端展示保持一致） */
const BADGE_KEYS = new Set([
  'kill3',
  'kill4',
  'kill5',
  'god',
  'money',
  'soldier',
  'hurt',
  'attack',
  'firstBlood',
]);

function parseBadges(value: unknown): string[] | undefined {
  if (!Array.isArray(value)) return undefined;

  const badges: string[] = [];
  for (const item of value) {
    if (typeof item !== 'string') continue;
    if (!BADGE_KEYS.has(item)) continue;
    if (badges.includes(item)) continue;
    badges.push(item);
  }

  return badges.length > 0 ? badges : undefined;
}

function parseBans(value: unknown): { teamId: number; championId: number; pickTurn?: number }[] | undefined {
  if (!Array.isArray(value)) return undefined;

  const bans: { teamId: number; championId: number; pickTurn?: number }[] = [];

  for (const item of value) {
    if (!isRecord(item)) continue;

    const championId = Math.round(num(item.championId, 0));
    if (championId <= 0) continue;

    const teamId = Math.round(num(item.teamId, 0));
    if (teamId !== 100 && teamId !== 200) continue;

    bans.push({
      teamId,
      championId,
      pickTurn: item.pickTurn === undefined ? undefined : Math.round(num(item.pickTurn, 0)),
    });
  }

  return bans.length > 0 ? bans : undefined;
}

function parseParticipant(raw: unknown): ParticipantPayload | null {
  if (!isRecord(raw)) return null;

  const summonerName = str(raw.summonerName) || str(raw.playerName);
  const playerName = str(raw.playerName) || summonerName;

  if (!summonerName || !playerName) return null;

  const teamId = int(raw.teamId);
  if (teamId !== 100 && teamId !== 200) return null;

  return {
    summonerName: summonerName.slice(0, 40),
    playerName: playerName.slice(0, 40),
    teamId,
    position: str(raw.position) || undefined,
    championId: raw.championId === undefined ? undefined : int(raw.championId),
    championName: str(raw.championName) || undefined,
    win: Boolean(raw.win),
    kills: int(raw.kills),
    deaths: int(raw.deaths),
    assists: int(raw.assists),
    cs: int(raw.cs),
    gold: int(raw.gold),
    damageToChampions: int(raw.damageToChampions),
    damageTaken: int(raw.damageTaken),
    visionScore: int(raw.visionScore),
    wardsPlaced: int(raw.wardsPlaced),
    wardsKilled: int(raw.wardsKilled),
    items: optionalIntArray(raw.items),
    spells: optionalIntArray(raw.spells),
    perks: raw.perks,
    badges: parseBadges(raw.badges),
  };
}

/**
 * 校验上行数据。
 * 原则：字段能缺就补默认值，但身份字段（gameId / 玩家名 / 队伍）必须齐全，
 * 否则入库后统计会变成脏数据。
 */
export function validateMatchPayload(raw: unknown): ValidationResult {
  if (!isRecord(raw)) return { ok: false, error: 'payload must be an object' };

  const gameIdRaw = raw.gameId;
  const gameId =
    typeof gameIdRaw === 'number' ? String(gameIdRaw) : str(gameIdRaw);
  if (!gameId) return { ok: false, error: 'gameId is required' };

  const playedAt = str(raw.playedAt);
  if (!playedAt || Number.isNaN(Date.parse(playedAt))) {
    return { ok: false, error: 'playedAt must be an ISO date string' };
  }

  const durationSec = int(raw.durationSec);
  if (durationSec <= 0) return { ok: false, error: 'durationSec must be > 0' };

  if (!Array.isArray(raw.participants)) {
    return { ok: false, error: 'participants must be an array' };
  }

  const participants: ParticipantPayload[] = [];
  const seen = new Set<string>();

  for (const item of raw.participants) {
    const parsed = parseParticipant(item);
    if (!parsed) continue;
    if (seen.has(parsed.summonerName)) continue;

    seen.add(parsed.summonerName);
    participants.push(parsed);
  }

  if (participants.length < 2) {
    return { ok: false, error: 'participants must contain at least 2 valid rows' };
  }

  const winningTeam = int(raw.winningTeam);

  return {
    ok: true,
    value: {
      gameId,
      queueId: int(raw.queueId),
      mode: str(raw.mode) || undefined,
      patch: str(raw.patch) || undefined,
      playedAt: new Date(playedAt).toISOString(),
      durationSec,
      winningTeam: winningTeam === 200 ? 200 : 100,
      uploadedBy: str(raw.uploadedBy) || undefined,
      bans: parseBans(raw.bans),
      participants,
    },
  };
}
