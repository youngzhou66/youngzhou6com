'use client';

import { useState } from 'react';
import type { ChampionEntry } from '@/data/champions';

/** 英雄图标：加载失败时退化成「名字首字」色块，避免出现空白框 */
function ChampionIcon({
  name,
  url,
  sizeClass,
}: {
  name: string;
  url: string;
  sizeClass: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`${sizeClass} flex flex-shrink-0 items-center justify-center rounded-md border border-white/10 bg-cyan-500/10 text-[11px] font-semibold text-cyan-200`}
      >
        {name.slice(0, 1)}
      </div>
    );
  }

  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src={url}
      alt={name}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`${sizeClass} flex-shrink-0 rounded-md border border-white/10 object-cover`}
    />
  );
}

interface ChampionPickCardProps {
  champion: ChampionEntry;
  /** 每人抽到 3 个英雄时用紧凑样式：图标 + 名字竖排，塞进一行 */
  compact?: boolean;
}

export default function ChampionPickCard({
  champion,
  compact = false,
}: ChampionPickCardProps) {
  const title = `${champion.name} · OP.GG #${champion.rank} · 胜率 ${champion.winRate.toFixed(1)}% · 登场率 ${champion.pickRate.toFixed(1)}%`;

  if (compact) {
    const compactWinColor =
      champion.winRate >= 50 ? 'text-emerald-300' : 'text-red-300';

    return (
      <div
        title={title}
        className="flex h-full min-w-0 flex-col items-center gap-0.5 rounded-lg border border-white/10 bg-white/[0.04] px-1 py-1.5 shadow-sm transition-colors hover:border-cyan-400/30"
      >
        <ChampionIcon name={champion.name} url={champion.imageUrl} sizeClass="h-8 w-8" />

        {/* 名字固定两行高度并居中：1 行 / 2 行的卡片内部对齐一致，不会一高一低 */}
        <div className="flex h-[22px] w-full items-center justify-center">
          <span className="line-clamp-2 text-center text-[10px] font-medium leading-[11px] text-gray-200">
            {champion.name}
          </span>
        </div>

        {/* 3 个英雄时也要能看到胜率/登场率：两个数字靠颜色区分，不加文字前缀 */}
        <div className="tnum flex items-center gap-1 text-[9px] leading-none">
          <span className={compactWinColor}>{champion.winRate.toFixed(1)}</span>
          <span className="h-2 w-px bg-white/15" />
          <span className="text-sky-300/75">{champion.pickRate.toFixed(1)}</span>
        </div>
      </div>
    );
  }

  const winColor =
    champion.winRate >= 50
      ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20'
      : 'bg-red-500/10 text-red-300 border-red-500/20';

  return (
    <div
      title={title}
      className="flex min-w-0 items-start gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-1.5 py-1.5 shadow-sm transition-colors hover:border-cyan-400/30"
    >
      <ChampionIcon name={champion.name} url={champion.imageUrl} sizeClass="h-8 w-8" />
      <div className="min-w-0 flex-1">
        <div className="text-[11px] font-semibold leading-tight text-gray-100 break-words">
          {champion.name}
        </div>
        <div className="mt-1 flex flex-wrap items-center gap-1">
          <span
            className={`inline-flex items-center rounded border px-1 py-0.5 text-[9px] font-medium leading-none ${winColor}`}
          >
            胜 {champion.winRate.toFixed(1)}%
          </span>
          <span className="inline-flex items-center rounded border border-sky-500/20 bg-sky-500/10 px-1 py-0.5 text-[9px] font-medium leading-none text-sky-300">
            登 {champion.pickRate.toFixed(1)}%
          </span>
        </div>
      </div>
    </div>
  );
}
