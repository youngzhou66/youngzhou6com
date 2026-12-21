'use client';

import { motion } from 'framer-motion';
import { POSITION_LABELS, TIER_INFO } from '@/data/players';
import type { ChampionDraws } from '@/lib/champions/types';
import { POSITIONS } from '@/lib/grouping/constants';
import { formatElo, formatWeight } from '@/lib/grouping/elo';
import { tagStyleFor } from '@/lib/players/tags';
import type { Team } from '@/lib/grouping/types';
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
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 + teamIndex * 0.1 }}
      className={`${styles.teamCard} relative rounded-2xl overflow-hidden tnum ${
        teamIndex === 0 ? 'border-blue-500/40' : 'border-red-500/40'
      }`}
    >
      <div
        className={`absolute inset-0 bg-gradient-to-br ${team.color} opacity-15`}
      />
      <div className="relative p-3 sm:p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`${styles.teamIcon} w-10 h-10 rounded-xl flex items-center justify-center text-xl`}>
              {teamIndex === 0 ? '🛡️' : '⚔️'}
            </div>
            <div>
              <h3 className="text-3xl font-display text-white">
                {team.name}
              </h3>
              <div className="text-white/80 text-xs mt-0.5">
                {teamIndex === 0 ? 'BLUE SIDE' : 'RED SIDE'}
              </div>
            </div>
          </div>
          <div className={styles.teamScore}>
            <div className="text-white/70 text-xs tracking-wide">
              队伍加权总分
            </div>
            <div className="text-white text-3xl font-bold">
              {formatElo(team.totalWeightedElo)}
            </div>
            <div className="text-white/70 text-[10px] mt-0.5">
              原始总分 {formatElo(team.totalRawElo)}
            </div>
          </div>
        </div>
      </div>

      <div className="relative p-2 sm:p-4 space-y-2 bg-black/20">
        {POSITIONS.map((position) => {
          const groupedPlayer = team.players.find(
            (player) => player.position === position
          );

          if (!groupedPlayer) return null;

          const tier = TIER_INFO[groupedPlayer.tier];
          const champions = championDraws[groupedPlayer.player.name];
          const tags = groupedPlayer.player.tags ?? [];

          return (
            <div
              key={position}
              className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 p-2 sm:gap-3 sm:p-3 rounded-xl bg-white/[0.035] hover:bg-white/[0.07] border border-white/10 transition-colors"
            >
              <div
                className={`w-9 h-9 rounded-lg ${tier.color} flex items-center justify-center text-lg flex-shrink-0`}
              >
                {POSITION_LABELS[position].icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs text-gray-400 flex items-center gap-1.5">
                  <span className="font-medium text-gray-300">
                    {POSITION_LABELS[position].zh}
                  </span>
                  <span className="text-gray-600">·</span>
                  <span>{tier.label}</span>
                </div>
                <div className="font-semibold text-white text-sm break-words">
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
              <div className="flex flex-col items-end gap-1 flex-shrink-0">
                <div
                  className={`px-2.5 py-1 rounded-full text-white text-xs font-bold ${tier.color}`}
                  title={`${POSITION_LABELS[position].zh}位置权重 ×${formatWeight(
                    groupedPlayer.weight
                  )}`}
                >
                  {tier.icon} 原始 {formatElo(groupedPlayer.rawElo)}
                </div>
                <div className="text-[10px] text-gray-500 whitespace-nowrap">
                  加权 {formatElo(groupedPlayer.weightedElo)}（×
                  {formatWeight(groupedPlayer.weight)}）
                </div>
              </div>
              {champions && champions.length > 0 && (
                <div
                  className={`col-span-full grid gap-1.5 ${
                    champions.length >= 3 ? 'grid-cols-3' : champions.length === 2 ? 'grid-cols-2' : 'grid-cols-1'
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
