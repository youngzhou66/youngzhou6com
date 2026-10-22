'use client';

import StatsBoard from '@/components/stats/StatsBoard';

export default function StatsPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-24 text-gray-200">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="hex-title text-4xl">内战战绩</h1>
          <p className="hex-tech mt-2 text-xs" style={{ color: 'var(--hex-text-dim)' }}>
            选手看板 · 战绩看板 · 评分按胜率 / KDA / 补刀 / 伤害 / 视野加权
          </p>
        </div>
        <a
          href="/"
          className="hex-tech text-xs transition-colors"
          style={{ color: 'var(--hex-gold)' }}
        >
          ← 回到分组
        </a>
      </div>

      <div className="hex-panel p-5">
        <StatsBoard variant="page" />
      </div>
    </main>
  );
}
