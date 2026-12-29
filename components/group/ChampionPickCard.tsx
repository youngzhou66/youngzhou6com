'use client';

import { useState } from 'react';
import type { ChampionEntry } from '@/data/champions';

/** 英雄图标：加载失败时退化成黑金首字徽标 */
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
        className={`${sizeClass} flex flex-shrink-0 items-center justify-center rounded-md border border-[#c89b3c]/35 bg-[#c89b3c]/10 text-xs font-semibold text-[#f3e4bc]`}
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
      className={`${sizeClass} flex-shrink-0 rounded-md border border-[#c89b3c]/30 object-cover`}
    />
  );
}

interface ChampionPickCardProps {
  champion: ChampionEntry;
  /** 每人抽到 3 个英雄时用紧凑竖排卡片 */
  compact?: boolean;
}

export default function ChampionPickCard({
  champion,
  compact = false,
}: ChampionPickCardProps) {
  const title = `${champion.name} · OP.GG #${champion.rank} · 胜率 ${champion.winRate.toFixed(1)}% · 登场率 ${champion.pickRate.toFixed(1)}%`;
  const winUp = champion.winRate >= 50;

  if (compact) {
    return (
      <div
        title={title}
        className="flex h-full min-w-0 flex-col items-center gap-1 rounded-lg border border-slate-400/15 bg-[#080b12]/90 px-1.5 py-1.5 transition-colors hover:border-[#c89b3c]/45"
      >
        <ChampionIcon
          name={champion.name}
          url={champion.imageUrl}
          sizeClass="h-9 w-9"
        />
        <div className="flex h-[24px] w-full items-center justify-center">
          <span className="line-clamp-2 text-center text-[10px] font-medium leading-[12px] text-[#f5f0e6]">
            {champion.name}
          </span>
        </div>
        <div className="tnum flex items-center gap-1 text-[10px] leading-none">
          <span className={winUp ? 'text-emerald-300' : 'text-rose-300'}>
            {champion.winRate.toFixed(1)}
          </span>
          <span className="h-2 w-px bg-slate-700" />
          <span className="text-slate-400">{champion.pickRate.toFixed(1)}</span>
        </div>
      </div>
    );
  }

  return (
    <div
      title={title}
      className="flex min-w-0 items-center gap-2 rounded-lg border border-slate-400/15 bg-[#080b12]/90 px-2 py-1.5 transition-colors hover:border-[#c89b3c]/45"
    >
      <ChampionIcon
        name={champion.name}
        url={champion.imageUrl}
        sizeClass="h-9 w-9"
      />
      <div className="min-w-0 flex-1 text-left">
        <div className="truncate text-xs font-semibold leading-tight text-[#f5f0e6]">
          {champion.name}
        </div>
        <div className="tnum mt-1 flex items-center gap-1.5 text-[10px] leading-none">
          <span
            className={`font-semibold ${
              winUp ? 'text-emerald-300' : 'text-rose-300'
            }`}
          >
            胜 {champion.winRate.toFixed(1)}%
          </span>
          <span className="text-slate-600">·</span>
          <span className="text-slate-400">
            登 {champion.pickRate.toFixed(1)}%
          </span>
        </div>
      </div>
    </div>
  );
}
