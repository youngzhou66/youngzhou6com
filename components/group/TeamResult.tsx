'use client';

import type { RefObject } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CHAMPION_POOL_OPTIONS } from '@/lib/champions/constants';
import type { ChampionDraws, ChampionPoolMode } from '@/lib/champions/types';
import { DEFAULT_ELO_THRESHOLD } from '@/lib/grouping/constants';
import { formatElo, winProbabilityFor } from '@/lib/grouping/elo';
import type { Team } from '@/lib/grouping/types';
import { RefreshIcon } from '@/components/ui/Icons';
import TeamCard from './TeamCard';

interface TeamResultProps {
  teams: Team[] | null;
  championDraws: ChampionDraws;
  championDrawError: string | null;
  championPoolMode: ChampionPoolMode;
  threshold: number;
  resultRef: RefObject<HTMLDivElement>;
  onRerollChampions: () => void;
}

export default function TeamResult({
  teams,
  championDraws,
  championDrawError,
  championPoolMode,
  threshold,
  resultRef,
  onRerollChampions,
}: TeamResultProps) {
  const signedEloDiffFromBlue = teams
    ? teams[0].totalWeightedElo - teams[1].totalWeightedElo
    : 0;
  const eloDiff = Math.abs(signedEloDiffFromBlue);
  const maxElo = teams
    ? Math.max(teams[0].totalWeightedElo, teams[1].totalWeightedElo)
    : 1;
  const diffRatio = maxElo > 0 ? eloDiff / maxElo : 0;

  const withinStrict = diffRatio <= DEFAULT_ELO_THRESHOLD;
  const withinThreshold = diffRatio <= threshold;
  const balanceColor = withinStrict
    ? 'text-emerald-300'
    : withinThreshold
    ? 'text-amber-300'
    : 'text-rose-300';
  const balanceBadge = withinStrict
    ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-200'
    : withinThreshold
    ? 'border-amber-400/30 bg-amber-400/10 text-amber-200'
    : 'border-rose-400/30 bg-rose-400/10 text-rose-200';
  const balanceLabel = withinStrict
    ? '势均力敌'
    : withinThreshold
    ? '差距不大'
    : '有一定差距';

  const blueWinRate = teams ? winProbabilityFor(signedEloDiffFromBlue) : 0.5;
  const bluePercent = Math.round(blueWinRate * 1000) / 10;
  const redPercent = Math.round((1 - blueWinRate) * 1000) / 10;
  const formatWinRate = (value: number) => `${(value * 100).toFixed(1)}%`;

  return (
    <AnimatePresence mode="wait">
      {teams && (
        <motion.div
          key="result"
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
                  分组完成 · 位置已分配 · 英雄已抽取
                </span>
                <span className="h-px flex-1 bg-slate-400/15" />
              </div>

              <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                {teams.map((team, teamIndex) => (
                  <TeamCard
                    key={team.name}
                    team={team}
                    teamIndex={teamIndex}
                    championDraws={championDraws}
                  />
                ))}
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
                      蓝方加权
                    </span>
                    <span className="text-2xl font-bold text-white">
                      {formatElo(teams[0].totalWeightedElo)}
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
                      {formatElo(teams[1].totalWeightedElo)}
                    </span>
                    <span className="text-xs font-medium text-[#f48a96]">
                      红方加权
                    </span>
                  </div>
                </div>

                {/* 蓝红胜算对比条 */}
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

                {championDrawError && (
                  <div className="mt-4 rounded-xl border border-rose-400/30 bg-rose-400/10 px-4 py-2.5 text-xs text-rose-200">
                    {championDrawError}
                  </div>
                )}

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-400/15 pt-4">
                  <button
                    onClick={onRerollChampions}
                    title="保持当前队伍和位置，只重新抽取英雄"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-teal-400/35 bg-teal-400/15 px-4 py-2 text-sm font-medium text-teal-200 transition-colors hover:bg-teal-400/25"
                  >
                    <RefreshIcon size={14} />
                    重新抽英雄
                  </button>
                  <span className="text-xs text-slate-400">
                    {
                      CHAMPION_POOL_OPTIONS.find(
                        (option) => option.id === championPoolMode
                      )?.hint
                    }
                  </span>
                </div>

                <p className="mt-3 text-[11px] leading-relaxed text-slate-400">
                  按位置加权总分与标准 ELO 公式估算胜算（仅保证总分接近，单路可能存在档位差）；英雄卡数字依次为 OP.GG 胜率与登场率。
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
                无法为 10 位玩家分配满足当前约束的阵容，请尝试：
              </p>
              <ul className="mx-auto mt-4 max-w-sm space-y-1.5 text-left text-xs text-slate-400">
                <li>• 取消部分位置锁定后重试</li>
                <li>• 检查“必须同队 / 不要同队”约束是否冲突</li>
                <li>• 更换部分玩家或切换「真随机」模式</li>
                <li>• 适当调高加权 ELO 差值阈值</li>
              </ul>
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
