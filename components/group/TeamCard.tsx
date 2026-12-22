'use client';

import { motion } from 'framer-motion';
import { POSITION_LABELS, TIER_INFO } from '@/data/players';
import type { ChampionDraws } from '@/lib/champions/types';
import { POSITIONS } from '@/lib/grouping/constants';
import { formatElo, formatWeight } from '@/lib/grouping/elo';
import { tagStyleFor } from '@/lib/players/tags';
import type { Team } from '@/lib/grouping/types';
import { POSITION_META, TIER_STYLE } from '@/lib/ui/theme';
import { PositionIcon, ShieldIcon, SwordsIcon } from '@/components/ui/Icons';
import ChampionPickCard from './ChampionPickCard';
import styles from './arena.module.css';

interface TeamCardProps {
  team: Team;
  teamIndex: number;
  championDraws: ChampionDraws;
}

export default function TeamCard({
  team,
  teamIndex,
  championDraws,
}: TeamCardProps) {
  const isBlue = teamIndex === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 + teamIndex * 0.08 }}
      className={`${styles.teamCard} ${
        isBlue ? styles.teamCardBlue : styles.teamCardRed
      } tnum relative overflow-hidden rounded-2xl`}
    >
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b ${
          isBlue
            ? 'from-[#4f8cff]/14 to-transparent'
            : 'from-[#f06575]/14 to-transparent'
        }`}
      />

      <div className="relative p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
                isBlue
                  ? 'border-[#4f8cff]/35 bg-[#4f8cff]/15 text-[#8cb4ff]'
                  : 'border-[#f06575]/35 bg-[#f06575]/15 text-[#f598a3]'
              }`}
            >
              {isBlue ? <ShieldIcon size={20} /> : <SwordsIcon size={20} />}
            </div>
            <div>
              <h3 className="font-display text-2xl text-white sm:text-[26px]">
                {team.name}
              </h3>
              <div
                className={`mt-0.5 text-[11px] font-medium tracking-wider ${
                  isBlue ? 'text-[#8cb4ff]' : 'text-[#f598a3]'
                }`}
              >
                {isBlue ? 'BLUE SIDE' : 'RED SIDE'}
              </div>
            </div>
          </div>

          <div className={styles.teamScore}>
            <div className="text-[11px] text-slate-400">加权总分</div>
            <div className="text-2xl font-bold leading-tight text-white sm:text-3xl">
              {formatElo(team.totalWeightedElo)}
            </div>
            <div className="mt-0.5 text-[11px] text-slate-400">
              原始 {formatElo(team.totalRawElo)}
            </div>
          </div>
        </div>
      </div>

      <div className="relative space-y-2 border-t border-slate-400/10 bg-[#0b111b]/45 p-3 sm:p-4">
        {POSITIONS.map((position) => {
          const groupedPlayer = team.players.find(
            (player) => player.position === position
          );

          if (!groupedPlayer) return null;

          const tier = TIER_INFO[groupedPlayer.tier];
          const tierStyle = TIER_STYLE[groupedPlayer.tier];
          const posMeta = POSITION_META[position];
          const champions = championDraws[groupedPlayer.player.name];
          const tags = groupedPlayer.player.tags ?? [];

          return (
            <div
              key={position}
              className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2.5 rounded-xl border border-slate-400/10 bg-[#161f2e]/85 p-2.5 transition-colors hover:border-slate-400/25 hover:bg-[#1c2738]/90 sm:gap-3 sm:p-3"
            >
              <div
                className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg border"
                style={{
                  color: posMeta.color,
                  backgroundColor: posMeta.bg,
                  borderColor: posMeta.border,
                }}
                title={POSITION_LABELS[position].zh}
              >
                <PositionIcon position={position} size={18} />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5 text-xs">
                  <span className="font-medium" style={{ color: posMeta.color }}>
                    {POSITION_LABELS[position].zh}
                  </span>
                  <span className="text-slate-600">·</span>
                  <span className="text-slate-400">{tier.label}</span>
                </div>
                <div className="break-words text-sm font-semibold text-slate-100">
                  {groupedPlayer.player.name}
                </div>
                {tags.length > 0 && (
                  <div className="mt-1 flex flex-wrap gap-1">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className={`rounded-full border px-1.5 py-0.5 text-[10px] leading-tight ${tagStyleFor(
                          tag
                        )}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex flex-shrink-0 flex-col items-end gap-1">
                <div
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${tierStyle.badgeClass}`}
                  title={`${tier.label} · ${POSITION_LABELS[position].zh}位置权重 ×${formatWeight(
                    groupedPlayer.weight
                  )}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={tierStyle.emblem}
                    alt={tierStyle.emblemAlt}
                    className={
                      groupedPlayer.tier === 'songbaoxianren'
                        ? 'h-3.5 w-3.5 object-contain opacity-80'
                        : 'h-4 w-5 object-contain'
                    }
                  />
                  <span>{formatElo(groupedPlayer.rawElo)}</span>
                </div>
                <div className="whitespace-nowrap text-[11px] text-slate-400">
                  加权 {formatElo(groupedPlayer.weightedElo)}
                  <span className="ml-1 text-slate-500">
                    ×{formatWeight(groupedPlayer.weight)}
                  </span>
                </div>
              </div>

              {champions && champions.length > 0 && (
                <div
                  className={`col-span-full grid gap-1.5 ${
                    champions.length >= 3
                      ? 'grid-cols-3'
                      : champions.length === 2
                      ? 'grid-cols-2'
                      : 'grid-cols-1'
                  }`}
                >
                  {champions.map((champion) => (
                    <ChampionPickCard
                      key={champion.key}
                      champion={champion}
                      compact={champions.length >= 3}
                    />
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}
