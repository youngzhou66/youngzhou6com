'use client';

import StatsBoard from '@/components/stats/StatsBoard';

export default function StatsPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-24 text-gray-200">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-4xl text-white">📊 内战战绩</h1>
          <p className="mt-2 text-sm text-gray-400">
            选手看板 · 战绩看板 · 评分按胜率 / KDA / 补刀 / 伤害 / 视野加权
          </p>
        </div>
        <a
          href="/"
          className="text-sm text-cyan-300/80 transition-colors hover:text-cyan-200"
        >
          ← 回到分组
        </a>
      </div>

      <div className="glass rounded-2xl p-5">
        <StatsBoard variant="page" />
      </div>
    </main>
  );
}
