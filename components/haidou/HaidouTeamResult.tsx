'use client';

import type { RefObject } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { TIER_INFO } from '@/data/players';
import { DEFAULT_ELO_THRESHOLD } from '@/lib/grouping/constants';
import { formatElo, winProbabilityFor } from '@/lib/grouping/elo';
import type { HaidouTeam } from '@/lib/grouping/haidou';
import { tagStyleFor } from '@/lib/players/tags';
import { TIER_STYLE } from '@/lib/ui/theme';
import { ShieldIcon, SwordsIcon } from '@/components/ui/Icons';
import styles from '@/components/group/arena.module.css';

interface HaidouTeamResultProps {
  teams: HaidouTeam[] | null;
  threshold: number;
  resultRef: RefObject<HTMLDivElement>;
}

export default function HaidouTeamResult({
  teams,
  threshold,
  resultRef,
}: HaidouTeamResultProps) {
  const signedDiff = teams ? teams[0].totalElo - teams[1].totalElo : 0;
  const eloDiff = Math.abs(signedDiff);
  const maxElo = teams ? Math.max(teams[0].totalElo, teams[1].totalElo) : 1;
  const diffRatio = maxElo > 0 ? eloDiff / maxElo : 0;

  const withinStrict = diffRatio <= DEFAULT_ELO_THRESHOLD;
  const withinThreshold = diffRatio <= threshold;
  const balanceColor = withinStrict
    ? 'text-emerald-300'
    : withinThreshold
    ? 'text-amber-300'
    : 'text-rose-300';
  const balanceBadge = withinStrict
    ? 'border-emerald-400/30 bg-emerald-400/15 text-emerald-200'
    : withinThreshold
    ? 'border-amber-400/30 bg-amber-400/15 text-amber-200'
    : 'border-rose-400/30 bg-rose-400/15 text-rose-200';
  const balanceLabel = withinStrict
    ? '势均力敌'
    : withinThreshold
    ? '差距不大'
    : '有一定差距';

  const blueWinRate = teams ? winProbabilityFor(signedDiff) : 0.5;
  const bluePercent = Math.round(blueWinRate * 1000) / 10;
  const redPercent = Math.round((1 - blueWinRate) * 1000) / 10;
  const formatWinRate = (value: number) => `${(value * 100).toFixed(1)}%`;

  return (
    <AnimatePresence mode="wait">
      {teams && (
        <motion.div
          key="haidou-result"
          ref={resultRef}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.35 }}
          className="scroll-mt-24 space-y-5"
        >
          {teams[0].players.length === 5 && teams[1].players.length === 5 ? (
            <>
              <div className="flex items-center justify-center gap-3">
                <span className="h-px flex-1 bg-slate-400/15" />
                <span className="text-xs font-medium tracking-wide text-slate-300">
                  海斗分组完成 · 按海斗专属评级平衡
                </span>
                <span className="h-px flex-1 bg-slate-400/15" />
              </div>

              <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                {teams.map((team, teamIndex) => {
                  const isBlue = teamIndex === 0;

                  return (
                    <motion.div
                      key={team.name}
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
                            ? 'from-[#4f8cff]/15 to-transparent'
                            : 'from-[#f06575]/15 to-transparent'
                        }`}
                      />

                      <div className="relative flex items-center justify-between gap-3 p-4 sm:p-5">
                        <div className="flex items-center gap-3">
                          <div
                            className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
                              isBlue
                                ? 'border-[#4f8cff]/35 bg-[#4f8cff]/15 text-[#8cb4ff]'
                                : 'border-[#f06575]/35 bg-[#f06575]/15 text-[#f598a3]'
                            }`}
                          >
                            {isBlue ? (
                              <ShieldIcon size={20} />
                            ) : (
                              <SwordsIcon size={20} />
                            )}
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
                          <div className="text-[11px] text-slate-400">
                            海斗总分
                          </div>
                          <div className="text-2xl font-bold leading-tight text-white sm:text-3xl">
                            {formatElo(team.totalElo)}
                          </div>
                          <div className="mt-0.5 text-[11px] text-slate-400">
                            均 {formatElo(team.totalElo / 5)}
                          </div>
                        </div>
                      </div>

                      <div className="relative space-y-2 border-t border-slate-400/10 bg-[#0b111b]/45 p-3 sm:p-4">
                        {team.players.map((entry) => {
                          const tier = TIER_INFO[entry.tier];
                          const tierStyle = TIER_STYLE[entry.tier];
                          const tags = entry.player.tags ?? [];

                          return (
                            <div
                              key={entry.player.name}
                              className="flex items-center justify-between gap-3 rounded-xl border border-slate-400/10 bg-[#161f2e]/85 px-3 py-2.5 transition-colors hover:border-slate-400/25 hover:bg-[#1c2738]/90"
                            >
                              <div className="min-w-0 flex-1">
                                <div className="break-words text-sm font-semibold text-slate-100">
                                  {entry.player.name}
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

                              <div
                                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${tierStyle.badgeClass}`}
                              >
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={tierStyle.emblem}
                                  alt={tierStyle.emblemAlt}
                                  className={
                                    entry.tier === 'songbaoxianren'
                                      ? 'h-3.5 w-3.5 object-contain opacity-80'
                                      : 'h-4 w-5 object-contain'
                                  }
                                />
                                <span>{tier.label}</span>
                                <span className="opacity-80">{entry.elo}</span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="glass-strong mx-auto max-w-2xl rounded-2xl p-5"
              >
                <div className="tnum flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-baseline gap-2">
                    <span className="text-xs font-medium text-[#7aa8ff]">
                      蓝方总分
                    </span>
                    <span className="text-2xl font-bold text-white">
                      {formatElo(teams[0].totalElo)}
                    </span>
                  </div>

                  <div className="flex flex-col items-center gap-1">
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${balanceBadge}`}
                    >
                      {balanceLabel}
                    </span>
                    <span className={`text-sm font-semibold ${balanceColor}`}>
                      分差 {formatElo(eloDiff)}（{(diffRatio * 100).toFixed(1)}%）
                    </span>
                  </div>

                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-white">
                      {formatElo(teams[1].totalElo)}
                    </span>
                    <span className="text-xs font-medium text-[#f48a96]">
                      红方总分
                    </span>
                  </div>
                </div>

                <div className="mt-4">
                  <div className="tnum mb-1.5 flex items-center justify-between text-xs font-medium">
                    <span className="text-[#8cb4ff]">
                      蓝方胜算 {formatWinRate(blueWinRate)}
                    </span>
                    <span className="text-[#f598a3]">
                      红方胜算 {formatWinRate(1 - blueWinRate)}
                    </span>
                  </div>
                  <div className="flex h-2 w-full overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full bg-[#4f8cff] transition-all duration-500"
                      style={{ width: `${bluePercent}%` }}
                    />
                    <div
                      className="h-full bg-[#f06575] transition-all duration-500"
                      style={{ width: `${redPercent}%` }}
                    />
                  </div>
                </div>

                <p className="mt-3 text-[11px] leading-relaxed text-slate-400">
                  按海斗专属无位置 ELO 与标准公式估算胜算，不乘位置权重、不抽取英雄。本局记录已独立归入「海斗分组历史」。
                </p>
              </motion.div>
            </>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="glass rounded-2xl px-6 py-12 text-center"
            >
              <h3 className="font-display mb-2 text-2xl text-slate-100">
                分组失败
              </h3>
              <p className="text-sm text-slate-300">
                当前的「必须同队 / 不要同队」约束互相冲突，请调整约束后重试。
              </p>
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
