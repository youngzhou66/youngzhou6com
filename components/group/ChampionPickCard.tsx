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
        className={`${sizeClass} flex flex-shrink-0 items-center justify-center rounded-md border border-slate-400/20 bg-teal-400/10 text-xs font-semibold text-teal-200`}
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
      className={`${sizeClass} flex-shrink-0 rounded-md border border-slate-400/20 object-cover`}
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
      champion.winRate >= 50 ? 'text-emerald-300' : 'text-rose-300';

    return (
      <div
        title={title}
        className="flex h-full min-w-0 flex-col items-center gap-1 rounded-lg border border-slate-400/10 bg-[#0b111b]/70 px-1.5 py-2 transition-colors hover:border-teal-400/35"
      >
        <ChampionIcon
          name={champion.name}
          url={champion.imageUrl}
          sizeClass="h-8 w-8"
        />

        <div className="flex h-[26px] w-full items-center justify-center">
          <span className="line-clamp-2 text-center text-[11px] font-medium leading-[13px] text-slate-200">
            {champion.name}
          </span>
        </div>

        <div className="tnum flex items-center gap-1 text-[10px] leading-none">
          <span className={compactWinColor}>{champion.winRate.toFixed(1)}</span>
          <span className="h-2 w-px bg-slate-600" />
          <span className="text-slate-300">{champion.pickRate.toFixed(1)}</span>
        </div>
      </div>
    );
  }

  const winColor =
    champion.winRate >= 50
      ? 'bg-emerald-400/10 text-emerald-300 border-emerald-400/25'
      : 'bg-rose-400/10 text-rose-300 border-rose-400/25';

  return (
    <div
      title={title}
      className="flex min-w-0 items-center gap-2 rounded-lg border border-slate-400/10 bg-[#0b111b]/70 px-2 py-2 transition-colors hover:border-teal-400/35"
    >
      <ChampionIcon
        name={champion.name}
        url={champion.imageUrl}
        sizeClass="h-8 w-8"
      />
      <div className="min-w-0 flex-1">
        <div className="break-words text-xs font-semibold leading-tight text-slate-100">
          {champion.name}
        </div>
        <div className="tnum mt-1 flex flex-wrap items-center gap-1">
          <span
            className={`inline-flex items-center rounded border px-1.5 py-0.5 text-[10px] font-medium leading-none ${winColor}`}
          >
            胜 {champion.winRate.toFixed(1)}%
          </span>
          <span className="inline-flex items-center rounded border border-slate-400/20 bg-slate-700/35 px-1.5 py-0.5 text-[10px] font-medium leading-none text-slate-300">
            登 {champion.pickRate.toFixed(1)}%
          </span>
        </div>
      </div>
    </div>
  );
}
