'use client';

import type { RefObject } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CHAMPION_POOL_OPTIONS } from '@/lib/champions/constants';
import type { ChampionDraws, ChampionPoolMode } from '@/lib/champions/types';
import { DEFAULT_ELO_THRESHOLD } from '@/lib/grouping/constants';
import { formatElo, winProbabilityFor } from '@/lib/grouping/elo';
import type { Team } from '@/lib/grouping/types';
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
  // eloDiff 是「分差绝对值」用于展示；算胜率必须用带符号的差值，
  // 否则绝对值恒 ≥ 0 会让蓝方胜率永远 ≥ 50%（即使蓝方总分更低）。
  const signedEloDiffFromBlue = teams
    ? teams[0].totalWeightedElo - teams[1].totalWeightedElo
    : 0;
  const eloDiff = Math.abs(signedEloDiffFromBlue);
  const maxElo = teams
    ? Math.max(teams[0].totalWeightedElo, teams[1].totalWeightedElo)
    : 1;
  const diffRatio = maxElo > 0 ? eloDiff / maxElo : 0;

  // 颜色一律按用户当前阈值判定：过去最严格的一档写死在 10%，
  // 导致把阈值调到 5% 时，8% 的分差仍会显示成黄色“差距不大”。
  const withinStrict = diffRatio <= DEFAULT_ELO_THRESHOLD;
  const withinThreshold = diffRatio <= threshold;
  const balanceColor = withinStrict
    ? 'text-green-400'
    : withinThreshold
    ? 'text-yellow-400'
    : 'text-red-400';
  const balanceLabel = withinStrict
    ? '⚖️ 势均力敌'
    : withinThreshold
    ? '🙂 差距不大'
    : '😅 有一定差距';

  // 蓝方胜率用带符号差值，红方取其补数：两者恒为 100%，
  // 且 ELO 更高的一方胜率必然更高。
  const blueWinRate = teams ? winProbabilityFor(signedEloDiffFromBlue) : 0.5;
  const formatWinRate = (value: number) => `${(value * 100).toFixed(1)}%`;

  return (
    <AnimatePresence mode="wait">
      {teams && (
        <motion.div
          key="result"
          ref={resultRef}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4 }}
          className="space-y-6 scroll-mt-24"
        >
          {teams[0].players.length === 5 &&
          teams[1].players.length === 5 ? (
            <>
              <div className="rounded-xl border border-[#2a3546] bg-[#151c27] px-4 py-3 text-center text-xs text-gray-400">
                分组完成 · 位置已分配 · 英雄已抽取
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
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
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-center"
              >
                <div className="inline-flex max-w-full items-center gap-3 sm:gap-6 glass-strong rounded-2xl sm:rounded-full px-3 sm:px-8 py-4 tnum">
                  <div className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2">
                    <span className="text-blue-400 text-xs">蓝方加权</span>
                    <span className="text-xl font-bold text-white">
                      {formatElo(teams[0].totalWeightedElo)}
                    </span>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-xs text-gray-500">VS</span>
                    <span
                      className={`text-lg font-bold ${balanceColor}`}
                    >
                      {formatElo(eloDiff)} ({(diffRatio * 100).toFixed(1)}%)
                    </span>
                  </div>
                  <div className="flex flex-col-reverse sm:flex-row items-center gap-1 sm:gap-2">
                    <span className="text-xl font-bold text-white">
                      {formatElo(teams[1].totalWeightedElo)}
                    </span>
                    <span className="text-red-400 text-xs">红方加权</span>
                  </div>
                </div>
                <div className="mt-3">
                  <span className={`text-sm ${balanceColor}`}>
                    {balanceLabel}
                  </span>
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-center gap-3 text-xs">
                  <span className="rounded-lg border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-blue-300">
                    蓝方胜算 {formatWinRate(blueWinRate)}
                  </span>
                  <span className="rounded-lg border border-red-500/20 bg-red-500/10 px-3 py-1 text-red-300">
                    红方胜算 {formatWinRate(1 - blueWinRate)}
                  </span>
                </div>
                <div className="mt-2 text-[11px] text-gray-500">
                  分差按位置加权 ELO 计算 · 胜率由标准 ELO 公式（Δ400 ≈ 10 倍胜算）估算，仅供参考
                </div>
                <div className="mt-1 text-[11px] text-gray-600">
                  英雄卡：名字下方两个数字依次是胜率 · 登场率（OP.GG 同分段数据，绿=胜率过半）
                </div>
                <div className="mx-auto mt-2 max-w-lg text-[11px] leading-relaxed text-gray-500">
                  注意：这里衡量的是“队伍总分差”。总分为 0 不等于每条路都公平——
                  某一路可能差好几个档次，被另一路反向抵消掉，算法只保证总分接近。
                </div>
                {championDrawError && (
                  <div className="mt-4 mx-auto max-w-lg rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                    ⚠️ {championDrawError}
                  </div>
                )}
                <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                  <button
                    onClick={onRerollChampions}
                    title="保持当前队伍和位置，只重新抽取英雄"
                    className="px-5 py-2 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 text-sm rounded-lg border border-cyan-500/30 transition-colors"
                  >
                    🎲 重新抽英雄
                  </button>
                  <span className="text-xs text-gray-500">
                    {
                      CHAMPION_POOL_OPTIONS.find(
                        (option) => option.id === championPoolMode
                      )?.hint
                    }
                  </span>
                </div>
              </motion.div>
            </>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12 glass rounded-2xl"
            >
              <div className="text-6xl mb-4">😢</div>
              <h3 className="text-2xl font-display text-white mb-2">分组失败</h3>
              <p className="text-gray-400">
                无法为 10 位玩家分配满足位置约束的阵容，请尝试：
              </p>
              <ul className="text-gray-400 text-sm mt-4 space-y-1">
                <li>• 取消位置锁定后重试</li>
                <li>• 更换部分玩家后重试</li>
                <li>• 检查“同队/不要同队”约束是否冲突</li>
                <li>• 切换「真随机」模式</li>
                <li>• 调高加权 ELO 差值阈值</li>
              </ul>
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
