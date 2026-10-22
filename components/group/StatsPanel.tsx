'use client';

import { useState } from 'react';
import StatsBoard from '@/components/stats/StatsBoard';

/**
 * 主页里的可折叠战绩区（海克斯风）：
 * - 默认折叠，展开才挂载 StatsBoard 并请求后端（首屏零开销）
 * - 放在「分组与英雄设置」上方，不打断"选人 → 设置 → 分组"的主流程
 * - 折叠条做得醒目一些，避免在深色页面上糊成一片
 */
export default function StatsPanel() {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="hex-panel mt-4"
      style={{ borderLeft: '2px solid var(--hex-gold)' }}
    >
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-white/[0.03]"
      >
        <span className="flex min-w-0 items-center gap-2.5">
          <span className="hex-tech text-sm" style={{ color: 'var(--hex-gold)' }}>
            ◆
          </span>
          <span className="hex-title text-base">内战战绩</span>
          <span
            className="hex-tech hidden truncate text-[11px] sm:inline"
            style={{ color: 'var(--hex-text-dim)' }}
          >
            选手看板 · 战绩看板 · 点对局看装备符文
          </span>
        </span>

        <span
          className="hex-tech flex shrink-0 items-center gap-2 text-xs"
          style={{ color: 'var(--hex-gold)' }}
        >
          {open ? '收起' : '展开'}
          <span
            className={`inline-block transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          >
            ▾
          </span>
        </span>
      </button>

      {open && (
        <div
          className="border-t px-4 py-4"
          style={{ borderColor: 'rgba(200,155,60,.2)' }}
        >
          <StatsBoard variant="panel" />
        </div>
      )}
    </div>
  );
}
