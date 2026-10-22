'use client';

import { useEffect, useState } from 'react';
import { fetchMatchDetail, type MatchDetail, type MatchParticipant } from '@/lib/stats/api';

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

const POSITION_LABEL: Record<string, string> = {
  TOP: '上',
  JUNGLE: '野',
  MID: '中',
  BOTTOM: '下',
  UTILITY: '辅',
};

const POSITION_COLOR: Record<string, string> = {
  TOP: '#CD6D37',
  JUNGLE: '#0AC8B9',
  MID: '#9B7DCC',
  BOTTOM: '#E84057',
  UTILITY: '#00BFFF',
};

function parseIds(json: string | null): number[] {
  if (!json) return [];

  try {
    const value = JSON.parse(json);
    return Array.isArray(value) ? value.filter((item) => typeof item === 'number' && item > 0) : [];
  } catch {
    return [];
  }
}

function money(value: number): string {
  return `${(value / 10000).toFixed(1)}w`;
}

function damage(value: number): string {
  return value >= 10000 ? `${Math.round(value / 10000)}w` : String(value);
}

function PlayerRow({ player, patch }: { player: MatchParticipant; patch: string }) {
  const items = parseIds(player.items_json);
  const spells = parseIds(player.spells_json);
  const position = player.position ?? '';
  const posColor = POSITION_COLOR[position] ?? 'var(--hex-text-dim)';

  return (
    <div
      className="flex items-center gap-2 border-b py-1.5"
      style={{ borderColor: 'rgba(255,255,255,.05)' }}
    >
      <span
        className="hex-tech w-4 shrink-0 text-center text-[11px]"
        style={{ color: posColor }}
        title={position}
      >
        {POSITION_LABEL[position] ?? '?'}
      </span>

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={championIcon(player.champion_id ?? 0)}
        alt={player.champion_name ?? ''}
        loading="lazy"
        className="h-7 w-7 shrink-0 rounded-full border"
        style={{ borderColor: posColor }}
      />

      <div className="flex min-w-0 shrink-0 items-center gap-1">
        {spells.map((id) => (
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

      <div className="min-w-0 flex-1 truncate text-xs" style={{ color: 'var(--hex-text)' }}>
        {player.player_name}
      </div>

      <div className="hidden shrink-0 items-center gap-0.5 sm:flex">
        {items.slice(0, 7).map((id, index) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={`${id}-${index}`}
            src={itemIcon(id)}
            alt=""
            loading="lazy"
            className="h-5 w-5 rounded-sm border"
            style={{ borderColor: 'rgba(200,155,60,.25)' }}
          />
        ))}
      </div>

      <div className="hex-tech shrink-0 text-right text-[11px]" style={{ width: '64px', color: 'var(--hex-text)' }}>
        {player.kills}/{player.deaths}/{player.assists}
      </div>
      <div className="hex-tech hidden shrink-0 text-right text-[11px] sm:block" style={{ width: '40px', color: 'var(--hex-text-dim)' }}>
        {player.cs}
      </div>
      <div className="hex-tech hidden shrink-0 text-right text-[11px] md:block" style={{ width: '46px', color: 'var(--hex-gold)' }}>
        {money(player.gold)}
      </div>
      <div className="hex-tech hidden shrink-0 text-right text-[11px] md:block" style={{ width: '58px', color: 'var(--hex-teal)' }}>
        伤{damage(player.damage_to_champions)}
      </div>
      <div className="hex-tech hidden shrink-0 text-right text-[11px] lg:block" style={{ width: '58px', color: 'var(--hex-crimson)' }}>
        承{damage(player.damage_taken)}
      </div>
    </div>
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

  const blue = (detail?.participants ?? []).filter((player) => player.team_id === 100);
  const red = (detail?.participants ?? []).filter((player) => player.team_id === 200);

  const teamKills = (list: MatchParticipant[]) =>
    list.reduce((sum, player) => sum + player.kills, 0);

  const patch = detail?.match.patch ?? '';

  return (
    <div
      className="fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="hex-panel my-8 w-full max-w-4xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div
          className="flex items-center justify-between border-b px-4 py-2.5"
          style={{ borderColor: 'rgba(200,155,60,.2)' }}
        >
          <div className="hex-title text-sm">
            {detail
              ? `${detail.match.mode || '自定义'} · ${new Date(detail.match.played_at).toLocaleString('zh-CN')}`
              : '对局详情'}
          </div>
          <button
            onClick={onClose}
            className="hex-tech px-2 text-sm"
            style={{ color: 'var(--hex-text-dim)' }}
          >
            ✕
          </button>
        </div>

        <div className="p-3">
          {error && (
            <p className="hex-tech text-xs" style={{ color: 'var(--hex-crimson)' }}>
              {error}
            </p>
          )}

          {!detail && !error && (
            <p className="hex-tech text-xs" style={{ color: 'var(--hex-text-dim)' }}>
              正在读取对局…
            </p>
          )}

          {detail && (
            <div className="space-y-3">
              {[
                { list: blue, teamId: 100, label: '蓝色方', color: '#00BFFF' },
                { list: red, teamId: 200, label: '红色方', color: '#E84057' },
              ].map(({ list, teamId, label, color }) => {
                const won = detail.match.winning_team === teamId;

                return (
                  <div key={teamId}>
                    <div
                      className="flex items-center justify-between border-b pb-1"
                      style={{ borderColor: `${color}55` }}
                    >
                      <span className="hex-tech flex items-center gap-2 text-xs" style={{ color }}>
                        <span className="h-2 w-2" style={{ background: color }} />
                        {label}
                        <span
                          className="border px-1 text-[10px]"
                          style={{
                            color: won ? 'var(--hex-teal)' : 'var(--hex-crimson)',
                            borderColor: won ? 'rgba(10,200,185,.4)' : 'rgba(232,64,87,.4)',
                          }}
                        >
                          {won ? '胜利' : '失败'}
                        </span>
                      </span>
                      <span className="hex-tech text-[11px]" style={{ color: 'var(--hex-text-dim)' }}>
                        {teamKills(list)} 击杀 · {detail.match.duration_sec >= 0
                          ? `${Math.floor(detail.match.duration_sec / 60)}:${String(
                              detail.match.duration_sec % 60
                            ).padStart(2, '0')}`
                          : ''}
                      </span>
                    </div>

                    <div>
                      {list.map((player) => (
                        <PlayerRow
                          key={`${player.summoner_name}-${player.position}`}
                          player={player}
                          patch={patch}
                        />
                      ))}
                    </div>
                  </div>
                );
              })}

              <p className="hex-tech text-[10px]" style={{ color: 'var(--hex-muted)' }}>
                头像 / 装备来自 CommunityDragon 与腾讯 CDN，技能图标来自 Data Dragon
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
