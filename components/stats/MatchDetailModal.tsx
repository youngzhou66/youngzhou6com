'use client';

import { useEffect, useMemo, useState } from 'react';
import { fetchMatchDetail, type MatchDetail, type MatchParticipant } from '@/lib/stats/api';
import { scorePlayer } from '@/lib/stats/score';

/** 英雄头像：CommunityDragon 支持数字 ID */
function championIcon(id: number): string {
  return `https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/champion-icons/${id || 0}.png`;
}

/** 装备图标：腾讯国服 CDN，国内速度快 */
function itemIcon(id: number): string {
  return `https://game.gtimg.cn/images/lol/act/img/item/${id}.png`;
}

const SPELL_NAMES: Record<number, string> = {
  1: 'SummonerBoost',
  3: 'SummonerExhaust',
  4: 'SummonerFlash',
  6: 'SummonerHaste',
  7: 'SummonerHeal',
  11: 'SummonerSmite',
  12: 'SummonerTeleport',
  13: 'SummonerMana',
  14: 'SummonerDot',
  21: 'SummonerBarrier',
  32: 'SummonerSnowball',
  39: 'SummonerSnowURFSnowball_Mark',
};

function spellIcon(id: number, patch: string): string {
  const name = SPELL_NAMES[id] ?? 'SummonerFlash';
  const version = /^\d+\.\d+$/.test(patch) ? `${patch}.1` : '14.1.1';

  return `https://ddragon.leagueoflegends.com/cdn/${version}/img/spell/${name}.png`;
}

/** 符文图标：腾讯 CDN 支持数字 ID */
function runeIcon(id: number): string {
  return `https://game.gtimg.cn/images/lol/act/img/rune/${id}.png`;
}

const BADGE_LABEL: Record<string, string> = {
  kill3: '三杀',
  kill4: '四杀',
  kill5: '五杀',
  god: '超神',
  firstBlood: '一血',
  money: '经济',
  soldier: '补刀',
  hurt: '承伤',
  attack: '输出',
};

const POSITION: Record<string, { label: string; className: string }> = {
  TOP: { label: '上', className: 'hex-pos hex-pos-top' },
  JUNGLE: { label: '野', className: 'hex-pos hex-pos-jungle' },
  MID: { label: '中', className: 'hex-pos hex-pos-mid' },
  MIDDLE: { label: '中', className: 'hex-pos hex-pos-mid' },
  BOTTOM: { label: '下', className: 'hex-pos hex-pos-bottom' },
  UTILITY: { label: '辅', className: 'hex-pos hex-pos-support' },
  SUPPORT: { label: '辅', className: 'hex-pos hex-pos-support' },
};

function parseIds(json: string | null): number[] {
  if (!json) return [];

  try {
    const value = JSON.parse(json);
    return Array.isArray(value)
      ? value.filter((item) => typeof item === 'number' && item > 0)
      : [];
  } catch {
    return [];
  }
}

function parsePerkIds(json: string | null): number[] {
  if (!json) return [];

  try {
    const value = JSON.parse(json);
    const ids = Array.isArray(value?.perkIds) ? value.perkIds : [];

    return ids.filter((item: unknown) => typeof item === 'number' && item > 0).slice(0, 6);
  } catch {
    return [];
  }
}

function parseBadges(json: string | null): string[] {
  if (!json) return [];

  try {
    const value = JSON.parse(json);
    return Array.isArray(value) ? value.filter((item) => typeof item === 'string') : [];
  } catch {
    return [];
  }
}

function parseBans(json: string | null): { teamId: number; championId: number }[] {
  if (!json) return [];

  try {
    const value = JSON.parse(json);

    return Array.isArray(value)
      ? value.filter(
          (item) =>
            item &&
            (item.teamId === 100 || item.teamId === 200) &&
            typeof item.championId === 'number' &&
            item.championId > 0
        )
      : [];
  } catch {
    return [];
  }
}

function concise(value: number): string {
  if (value >= 10000) return `${(value / 10000).toFixed(1)}w`;
  if (value >= 1000) return `${(value / 1000).toFixed(1)}k`;

  return String(value);
}

interface Row extends MatchParticipant {
  items: number[];
  spells: number[];
  runes: number[];
  badges: string[];
  /** 单场评分（0~100），按与选手评分同一套公式，胜率项用本场胜负 */
  gameScore: number;
}

/** 全场第一的选手名（谁在哪项上最高） */
interface Leaders {
  damage: string | null;
  taken: string | null;
  gold: string | null;
  cs: string | null;
  kills: string | null;
}

function toRow(player: MatchParticipant, durationSec: number): Row {
  const minutes = Math.max(durationSec / 60, 1);
  const kda =
    (player.kills + player.assists) / (player.deaths === 0 ? 1 : player.deaths);

  const score = scorePlayer({
    winRate: player.win ? 1 : 0,
    avgKda: kda,
    avgCsPerMin: player.cs / minutes,
    avgDamage: player.damage_to_champions,
    avgVision: player.vision_score,
  });

  return {
    ...player,
    items: parseIds(player.items_json),
    spells: parseIds(player.spells_json),
    runes: parsePerkIds(player.perks_json),
    badges: parseBadges(player.badges_json),
    gameScore: score.total,
  };
}

function TeamBlock({
  rows,
  label,
  side,
  won,
  patch,
  teamKills,
  teamDeaths,
  teamAssists,
  mvpName,
  svpName,
  bans,
  leaders,
}: {
  rows: Row[];
  label: string;
  side: 'blue' | 'red';
  won: boolean;
  patch: string;
  teamKills: number;
  teamDeaths: number;
  teamAssists: number;
  mvpName: string | null;
  svpName: string | null;
  bans: number[];
  leaders: Leaders;
}) {
  return (
    <section className={`${side === 'blue' ? 'hex-side-blue' : 'hex-side-red'}`}>
      <header
        className="flex items-center justify-between px-3 py-1.5"
        style={{ borderBottom: '1px solid rgba(255,255,255,.06)' }}
      >
        <div className="flex items-center gap-2">
          <span
            className="hex-tech text-xs font-semibold uppercase tracking-wider"
            style={{ color: side === 'blue' ? '#00BFFF' : '#E84057' }}
          >
            {label}
          </span>
          <span
            className="hex-tech border px-1.5 text-[10px] leading-4"
            style={{
              color: won ? 'var(--hex-teal)' : 'var(--hex-crimson)',
              borderColor: won ? 'rgba(10,200,185,.45)' : 'rgba(232,64,87,.45)',
            }}
          >
            {won ? '胜利' : '失败'}
          </span>
        </div>
        <span className="hex-tech text-[11px]" style={{ color: 'var(--hex-text-dim)' }}>
          {teamKills} / {teamDeaths} / {teamAssists}
        </span>
      </header>

      {bans.length > 0 && (
        <div
          className="flex items-center gap-2 px-3 py-1.5"
          style={{ borderBottom: '1px solid rgba(255,255,255,.04)' }}
        >
          <span className="hex-label" style={{ color: 'var(--hex-muted)' }}>
            BAN
          </span>
          <div className="flex gap-1">
            {bans.map((id) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={id}
                src={championIcon(id)}
                alt=""
                loading="lazy"
                className="h-5 w-5 rounded-sm opacity-70 grayscale"
                style={{ border: '1px solid rgba(255,255,255,.12)' }}
              />
            ))}
          </div>
        </div>
      )}

      {rows.map((row) => {
        const position = POSITION[row.position ?? ''] ?? {
          label: '?',
          className: 'hex-pos',
        };
        const isMvp = mvpName === row.player_name;
        const isSvp = svpName === row.player_name;

        return (
          <div
            key={`${row.summoner_name}-${row.position}`}
            className="hex-row flex items-center gap-2 px-3 py-2"
          >
            <span className={position.className}>{position.label}</span>

            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={championIcon(row.champion_id ?? 0)}
              alt={row.champion_name ?? ''}
              loading="lazy"
              className="h-8 w-8 shrink-0 rounded-full border"
              style={{ borderColor: 'rgba(200,155,60,.25)' }}
            />

            <div className="flex shrink-0 flex-col gap-0.5">
              {row.spells.slice(0, 2).map((id) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={id}
                  src={spellIcon(id, patch)}
                  alt=""
                  loading="lazy"
                  className="h-4 w-4 rounded-sm"
                />
              ))}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <span className="truncate text-xs" style={{ color: 'var(--hex-gold-bright)' }}>
                  {row.player_name}
                </span>
                {isMvp && <span className="hex-badge hex-badge-mvp">MVP</span>}
                {isSvp && <span className="hex-badge hex-badge-svp">SVP</span>}
                {row.badges.slice(0, 3).map((badge) => (
                  <span
                    key={badge}
                    className="hex-tech border px-1 text-[9px] leading-4"
                    style={{
                      color: 'var(--hex-gold)',
                      borderColor: 'rgba(200,155,60,.35)',
                      background: 'rgba(200,155,60,.08)',
                    }}
                  >
                    {BADGE_LABEL[badge] ?? badge}
                  </span>
                ))}
                {(() => {
                  const marks: string[] = [];
                  if (leaders.damage === row.player_name) marks.push('伤害最高');
                  if (leaders.taken === row.player_name) marks.push('承伤最高');
                  if (leaders.gold === row.player_name) marks.push('经济最高');
                  if (leaders.cs === row.player_name) marks.push('补刀最多');
                  if (leaders.kills === row.player_name) marks.push('击杀最多');

                  return marks.slice(0, 2).map((mark) => (
                    <span
                      key={mark}
                      className="hex-tech border px-1 text-[9px] leading-4"
                      style={{
                        color: 'var(--hex-teal)',
                        borderColor: 'rgba(10,200,185,.4)',
                        background: 'rgba(10,200,185,.1)',
                      }}
                    >
                      {mark}
                    </span>
                  ));
                })()}
              </div>
              <div className="hex-tech mt-0.5 flex items-center gap-2 text-[11px]">
                <span style={{ color: 'var(--hex-text)' }}>
                  {row.kills}/{row.deaths}/{row.assists}
                </span>
                <span style={{ color: 'var(--hex-gold)' }}>{row.gameScore.toFixed(1)}</span>
                <span style={{ color: 'var(--hex-text-dim)' }}>金{concise(row.gold)}</span>
                <span style={{ color: 'var(--hex-teal)' }}>伤{concise(row.damage_to_champions)}</span>
                <span style={{ color: 'var(--hex-crimson)' }}>承{concise(row.damage_taken)}</span>
                <span style={{ color: 'var(--hex-text-dim)' }}>刀{row.cs}</span>
              </div>
            </div>

            <div className="hidden shrink-0 flex-col items-end gap-0.5 sm:flex">
              <div className="flex items-center gap-0.5">
                {row.items.slice(0, 7).map((id, index) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={`${id}-${index}`}
                    src={itemIcon(id)}
                    alt=""
                    loading="lazy"
                    className="h-6 w-6 rounded-sm border"
                    style={{ borderColor: 'rgba(200,155,60,.22)' }}
                  />
                ))}
              </div>
              {row.runes.length > 0 && (
                <div className="flex items-center gap-0.5">
                  {row.runes.map((id) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      key={id}
                      src={runeIcon(id)}
                      alt=""
                      loading="lazy"
                      className="h-3.5 w-3.5 rounded-full opacity-90"
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </section>
  );
}

export default function MatchDetailModal({
  matchId,
  onClose,
}: {
  matchId: string;
  onClose: () => void;
}) {
  const [detail, setDetail] = useState<MatchDetail | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    fetchMatchDetail(matchId)
      .then((value) => {
        if (!cancelled) setDetail(value);
      })
      .catch((err: unknown) => {
        if (!cancelled) setError(err instanceof Error ? err.message : '加载失败');
      });

    return () => {
      cancelled = true;
    };
  }, [matchId]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const model = useMemo(() => {
    if (!detail) return null;

    const duration = detail.match.duration_sec;
    const rows = detail.participants.map((player) => toRow(player, duration));
    const blue = rows.filter((row) => row.team_id === 100);
    const red = rows.filter((row) => row.team_id === 200);

    const totals = (list: Row[]) => ({
      kills: list.reduce((sum, row) => sum + row.kills, 0),
      deaths: list.reduce((sum, row) => sum + row.deaths, 0),
      assists: list.reduce((sum, row) => sum + row.assists, 0),
    });

    const bestOf = (list: Row[]) =>
      list.length === 0
        ? null
        : list.reduce((best, row) => (row.gameScore > best.gameScore ? row : best));

    const mvp = bestOf(blue);
    const svp = bestOf(red);

    const bans = parseBans(detail.match.bans_json);

    // 全场第一：伤害 / 承伤 / 经济 / 补刀 / 击杀（对应 WeGame 表现徽章的语义）
    const allRows = [...blue, ...red];
    const topBy = (pick: (row: Row) => number): string | null => {
      let best: Row | null = null;
      for (const row of allRows) {
        if (!best || pick(row) > pick(best)) best = row;
      }

      return best?.player_name ?? null;
    };

    const leaders: Leaders = {
      damage: topBy((row) => row.damage_to_champions),
      taken: topBy((row) => row.damage_taken),
      gold: topBy((row) => row.gold),
      cs: topBy((row) => row.cs),
      kills: topBy((row) => row.kills),
    };

    return {
      blue,
      red,
      blueTotals: totals(blue),
      redTotals: totals(red),
      mvpName: mvp?.player_name ?? null,
      svpName: svp?.player_name ?? null,
      blueWon: detail.match.winning_team === 100,
      blueBans: bans.filter((ban) => ban.teamId === 100).map((ban) => ban.championId),
      redBans: bans.filter((ban) => ban.teamId === 200).map((ban) => ban.championId),
      leaders,
    };
  }, [detail]);

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto p-4 backdrop-blur-md" style={{ background: "rgba(2,8,15,.84)" }}
      onClick={onClose}
    >
      <div
        className="hex-panel my-6 flex max-h-[90vh] w-full max-w-6xl flex-col overflow-hidden"
        onClick={(event) => event.stopPropagation()}
      >
        <div
          className="flex shrink-0 items-center justify-between border-b px-3 py-2"
          style={{ borderColor: 'rgba(200,155,60,.22)' }}
        >
          <div className="hex-title flex items-center gap-2 text-sm">
            <span>
              {detail
                ? `召唤师峡谷（自定义） · ${new Date(detail.match.played_at).toLocaleString('zh-CN')}`
                : '对局详情'}
            </span>
            {detail && (
              <span className="hex-tech text-[11px]" style={{ color: 'var(--hex-text-dim)' }}>
                {detail.participants.length} 人 ·{' '}
                {Math.floor(detail.match.duration_sec / 60)} 分钟
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="hex-tech px-2 text-base leading-none"
            style={{ color: 'var(--hex-text-dim)' }}
          >
            ✕
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto p-3">
          {error && (
            <p className="hex-tech p-3 text-xs" style={{ color: 'var(--hex-crimson)' }}>
              {error}
            </p>
          )}

          {!detail && !error && (
            <p className="hex-tech p-3 text-xs" style={{ color: 'var(--hex-text-dim)' }}>
              正在读取对局…
            </p>
          )}

          {detail && model && (
            <div className="space-y-3">
              <div className="grid gap-3 lg:grid-cols-2">
              <TeamBlock
                rows={model.blue}
                label="蓝色方"
                side="blue"
                won={model.blueWon}
                patch={detail.match.patch ?? ''}
                teamKills={model.blueTotals.kills}
                teamDeaths={model.blueTotals.deaths}
                teamAssists={model.blueTotals.assists}
                mvpName={model.mvpName}
                svpName={model.svpName}
                bans={model.blueBans}
                leaders={model.leaders}
              />

              <TeamBlock
                rows={model.red}
                label="红色方"
                side="red"
                won={!model.blueWon}
                patch={detail.match.patch ?? ''}
                teamKills={model.redTotals.kills}
                teamDeaths={model.redTotals.deaths}
                teamAssists={model.redTotals.assists}
                mvpName={model.mvpName}
                svpName={model.svpName}
                bans={model.redBans}
                leaders={model.leaders}
              />
              </div>

              <p className="hex-tech px-2 pb-1 text-[10px]" style={{ color: 'var(--hex-muted)' }}>
                MVP 取胜方单场评分最高，SVP 取败方最高；评分为本场数据代入同一套公式得出
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
