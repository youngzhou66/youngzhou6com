'use client';

import { useState, type RefObject } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { TIER_INFO } from '@/data/players';
import { DEFAULT_ELO_THRESHOLD } from '@/lib/grouping/constants';
import { formatElo, winProbabilityFor } from '@/lib/grouping/elo';
import type { HaidouTeam } from '@/lib/grouping/haidou';
import { formatHaidouShareText } from '@/lib/ui/share';
import { TIER_STYLE } from '@/lib/ui/theme';
import { CheckIcon, CopyIcon } from '@/components/ui/Icons';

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
  const [copied, setCopied] = useState(false);

  const signedDiff = teams ? teams[0].totalElo - teams[1].totalElo : 0;
  const eloDiff = Math.abs(signedDiff);
  const maxElo = teams ? Math.max(teams[0].totalElo, teams[1].totalElo) : 1;
  const diffRatio = maxElo > 0 ? eloDiff / maxElo : 0;

  const withinStrict = diffRatio <= DEFAULT_ELO_THRESHOLD;
  const withinThreshold = diffRatio <= threshold;
  const balanceBadge = withinStrict
    ? 'border-[#c89b3c]/50 bg-[#c89b3c]/15 text-[#f3e4bc]'
    : withinThreshold
    ? 'border-amber-400/40 bg-amber-400/15 text-amber-200'
    : 'border-rose-400/40 bg-rose-400/15 text-rose-200';
  const balanceLabel = withinStrict
    ? '势均力敌'
    : withinThreshold
    ? '差距不大'
    : '有一定差距';

  const blueWinRate = teams ? winProbabilityFor(signedDiff) : 0.5;
  const bluePercent = Math.round(blueWinRate * 1000) / 10;
  const redPercent = Math.round((1 - blueWinRate) * 1000) / 10;
  const formatWinRate = (value: number) => `${(value * 100).toFixed(1)}%`;

  async function handleCopy() {
    if (!teams) return;
    try {
      await navigator.clipboard.writeText(formatHaidouShareText(teams));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* 忽略 */
    }
  }

  return (
    <AnimatePresence mode="wait">
      {teams && (
        <motion.section
          key="haidou-result"
          ref={resultRef}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.3 }}
          className="scroll-mt-20"
        >
          {teams[0].players.length === 5 && teams[1].players.length === 5 ? (
            <div className="glass overflow-hidden">
              {/* 顶部海斗赛事计分台 */}
              <div
                className="border-b border-[#c89b3c]/20 p-4 sm:p-5"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(59,130,246,0.14) 0%, rgba(13,17,26,0.2) 34%, rgba(13,17,26,0.2) 66%, rgba(239,68,68,0.14) 100%)',
                }}
              >
                <div className="tnum flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="h-11 w-1.5 rounded-full bg-[#3b82f6] shadow-[0_0_12px_rgba(59,130,246,0.75)]" />
                    <div>
                      <div className="text-[11px] font-semibold tracking-[0.14em] text-[#60a5fa]">
                        BLUE SIDE · {formatWinRate(blueWinRate)}
                      </div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-bold text-white sm:text-3xl">
                          {formatElo(teams[0].totalElo)}
                        </span>
                        <span className="text-xs text-slate-400">
                          均 {formatElo(teams[0].totalElo / 5)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="order-last flex w-full flex-col items-center gap-2 sm:order-none sm:w-auto">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 text-xs font-semibold ${balanceBadge}`}
                    >
                      <span>{balanceLabel}</span>
                      <span className="opacity-50">·</span>
                      <span>
                        分差 {formatElo(eloDiff)} ({(diffRatio * 100).toFixed(1)}%)
                      </span>
                    </span>
                    <button
                      onClick={() => void handleCopy()}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-400/20 bg-[#121826] px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-[#c89b3c]/45 hover:text-[#f3e4bc]"
                    >
                      {copied ? (
                        <>
                          <CheckIcon size={13} className="text-emerald-300" />
                          <span className="text-emerald-300">已复制</span>
                        </>
                      ) : (
                        <>
                          <CopyIcon size={13} />
                          复制文字发群
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex flex-row-reverse items-center gap-3 text-right">
                    <div className="h-11 w-1.5 rounded-full bg-[#ef4444] shadow-[0_0_12px_rgba(239,68,68,0.75)]" />
                    <div>
                      <div className="text-[11px] font-semibold tracking-[0.14em] text-[#f87171]">
                        {formatWinRate(1 - blueWinRate)} · RED SIDE
                      </div>
                      <div className="flex flex-row-reverse items-baseline gap-2">
                        <span className="text-2xl font-bold text-white sm:text-3xl">
                          {formatElo(teams[1].totalElo)}
                        </span>
                        <span className="text-xs text-slate-400">
                          均 {formatElo(teams[1].totalElo / 5)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="relative mt-4 flex h-2 w-full overflow-hidden rounded-full bg-[#080b12]">
                  <div
                    className="h-full bg-gradient-to-r from-[#2563eb] to-[#60a5fa] transition-all duration-500"
                    style={{ width: `${bluePercent}%` }}
                  />
                  <div
                    className="h-full bg-gradient-to-r from-[#f87171] to-[#dc2626] transition-all duration-500"
                    style={{ width: `${redPercent}%` }}
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-white/80"
                  />
                </div>
              </div>

              {/* 5 行对称 1v1 档位排序展示 */}
              <div className="divide-y divide-[#c89b3c]/10">
                {Array.from({ length: 5 }, (_, idx) => {
                  const blue = teams[0].players[idx];
                  const red = teams[1].players[idx];
                  if (!blue || !red) return null;

                  const blueTier = TIER_INFO[blue.tier];
                  const blueStyle = TIER_STYLE[blue.tier];
                  const redTier = TIER_INFO[red.tier];
                  const redStyle = TIER_STYLE[red.tier];
                  const rowDiff = blue.elo - red.elo;

                  return (
                    <div
                      key={idx}
                      className="grid grid-cols-1 items-center gap-3 px-4 py-3 transition-colors hover:bg-white/[0.02] sm:grid-cols-[1fr_76px_1fr] sm:px-5"
                    >
                      {/* 蓝方选手 */}
                      <div className="flex items-center justify-between gap-2 border-l-2 border-[#3b82f6]/60 pl-2.5 sm:border-l-0 sm:pl-0">
                        <div className="min-w-0">
                          <div className="truncate text-sm font-bold text-[#f5f0e6]">
                            {blue.player.name}
                          </div>
                          {(blue.player.tags?.length ?? 0) > 0 && (
                            <div className="mt-0.5 flex flex-wrap gap-1">
                              {blue.player.tags!.slice(0, 2).map((tag) => (
                                <span
                                  key={tag}
                                  className="rounded border border-slate-400/15 bg-white/[0.04] px-1.5 py-0.5 text-[10px] text-slate-400"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                        <span
                          className={`tnum inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${blueStyle.badgeClass}`}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={blueStyle.emblem}
                            alt={blueStyle.emblemAlt}
                            className={
                              blue.tier === 'songbaoxianren'
                                ? 'h-3.5 w-3.5 object-contain opacity-80'
                                : 'h-4 w-5 object-contain'
                            }
                          />
                          {blueTier.label} {blue.elo}
                        </span>
                      </div>

                      {/* 中轴 */}
                      <div className="glass-inset tnum hidden flex-col items-center justify-center rounded-lg py-1.5 text-center sm:flex">
                        <span className="text-[10px] font-semibold tracking-wider text-slate-400">
                          #{idx + 1}
                        </span>
                        <span
                          className={`text-[10px] font-semibold ${
                            rowDiff === 0
                              ? 'text-[#c89b3c]'
                              : rowDiff > 0
                              ? 'text-[#60a5fa]'
                              : 'text-[#f87171]'
                          }`}
                        >
                          {rowDiff === 0
                            ? '均势'
                            : rowDiff > 0
                            ? `蓝 +${rowDiff}`
                            : `红 +${Math.abs(rowDiff)}`}
                        </span>
                      </div>

                      {/* 红方选手（镜像） */}
                      <div className="flex items-center justify-between gap-2 border-l-2 border-[#ef4444]/60 pl-2.5 sm:flex-row-reverse sm:border-l-0 sm:pl-0 sm:text-right">
                        <div className="min-w-0">
                          <div className="truncate text-sm font-bold text-[#f5f0e6]">
                            {red.player.name}
                          </div>
                          {(red.player.tags?.length ?? 0) > 0 && (
                            <div className="mt-0.5 flex flex-wrap gap-1 sm:justify-end">
                              {red.player.tags!.slice(0, 2).map((tag) => (
                                <span
                                  key={tag}
                                  className="rounded border border-slate-400/15 bg-white/[0.04] px-1.5 py-0.5 text-[10px] text-slate-400"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                        <span
                          className={`tnum inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${redStyle.badgeClass}`}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={redStyle.emblem}
                            alt={redStyle.emblemAlt}
                            className={
                              red.tier === 'songbaoxianren'
                                ? 'h-3.5 w-3.5 object-contain opacity-80'
                                : 'h-4 w-5 object-contain'
                            }
                          />
                          {redTier.label} {red.elo}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="border-t border-[#c89b3c]/15 bg-[#080b12]/70 px-4 py-2.5 text-center text-[11px] text-slate-400 sm:px-5">
                按海斗专属无位置 ELO 均衡（不乘位置权重、不抽英雄） · 本局已自动归入「海斗历史」
              </div>
            </div>
          ) : (
            <div className="glass px-6 py-12 text-center">
              <h3 className="font-display mb-2 text-xl text-[#f5f0e6]">
                分组失败
              </h3>
              <p className="text-sm text-slate-300">
                当前的「必须同队 / 不要同队」约束互相冲突，请调整后重试。
              </p>
            </div>
          )}
        </motion.section>
      )}
    </AnimatePresence>
  );
}
