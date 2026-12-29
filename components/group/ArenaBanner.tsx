'use client';

import Link from 'next/link';
import { CHAMPIONS_DATA } from '@/data/champions';
import { SHOW_INTERNAL_STATS } from '@/lib/features';
import type { GameMode } from '@/lib/grouping/haidou';
import {
  BookIcon,
  LockIcon,
  MegaphoneIcon,
  UnlockIcon,
} from '@/components/ui/Icons';

interface ArenaBannerProps {
  mode?: GameMode;
  isAdmin?: boolean;
  onShowAlgorithm?: () => void;
  onShowAnnouncement?: () => void;
  onShowAdmin?: () => void;
}

export default function ArenaBanner({
  mode = 'rift',
  isAdmin = false,
  onShowAlgorithm,
  onShowAnnouncement,
  onShowAdmin,
}: ArenaBannerProps) {
  const isHaidou = mode === 'haidou';

  return (
    <header className="sticky top-0 z-40 border-b border-[#c89b3c]/20 bg-[#06080d]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-3 sm:px-6 lg:px-8">
        {/* 左侧：品牌 + 模式切换胶囊 */}
        <div className="flex min-w-0 items-center gap-3 sm:gap-5">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2 text-sm font-bold tracking-tight text-[#f5f0e6]"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 32 32"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <path
                d="M16 2 28 8.8v14.4L16 30 4 23.2V8.8L16 2Z"
                fill="url(#yz-gold)"
                fillOpacity="0.18"
                stroke="url(#yz-gold)"
                strokeWidth="1.6"
              />
              <path
                d="m10 11 6 5.5L22 11m-6 5.5V23"
                stroke="#e6c678"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <defs>
                <linearGradient id="yz-gold" x1="4" y1="2" x2="28" y2="30">
                  <stop stopColor="#f0d38c" />
                  <stop offset="1" stopColor="#9f7322" />
                </linearGradient>
              </defs>
            </svg>
            <span className="hidden sm:inline">YOUNGZHOU6</span>
          </Link>

          <nav
            aria-label="模式切换"
            className="glass-inset flex items-center gap-0.5 rounded-lg p-0.5 text-xs"
          >
            <Link
              href="/"
              aria-current={!isHaidou ? 'page' : undefined}
              className={`rounded-md px-2.5 py-1 transition-colors ${
                !isHaidou
                  ? 'bg-[#c89b3c]/20 font-semibold text-[#f3e4bc] ring-1 ring-inset ring-[#c89b3c]/45'
                  : 'text-slate-400 hover:text-slate-100'
              }`}
            >
              峡谷 5v5
            </Link>
            <Link
              href="/haidou"
              aria-current={isHaidou ? 'page' : undefined}
              className={`rounded-md px-2.5 py-1 transition-colors ${
                isHaidou
                  ? 'bg-[#c89b3c]/20 font-semibold text-[#f3e4bc] ring-1 ring-inset ring-[#c89b3c]/45'
                  : 'text-slate-400 hover:text-slate-100'
              }`}
            >
              海斗 5v5
            </Link>
          </nav>

          <a
            href="#data-center"
            className="hidden text-xs text-slate-400 transition-colors hover:text-[#e6c678] md:inline"
          >
            数据中心
          </a>

          {SHOW_INTERNAL_STATS && (
            <a
              href="/stats"
              target="_blank"
              rel="noopener"
              className="hidden text-xs text-slate-400 transition-colors hover:text-[#e6c678] lg:inline"
            >
              内战战绩
            </a>
          )}
        </div>

        {/* 右侧：Patch + 快捷功能 */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <span className="tnum hidden rounded-md border border-[#c89b3c]/30 bg-[#c89b3c]/10 px-2 py-0.5 text-[11px] font-medium text-[#e6c678] sm:inline-flex">
            {isHaidou ? 'HAIDOU' : `PATCH ${CHAMPIONS_DATA.patch}`}
          </span>

          {onShowAnnouncement && (
            <button
              onClick={onShowAnnouncement}
              title="查看版本公告"
              className="inline-flex items-center gap-1 rounded-lg border border-slate-400/15 bg-[#121826] px-2.5 py-1.5 text-xs text-slate-300 hover:border-[#c89b3c]/45 hover:text-[#f3e4bc]"
            >
              <MegaphoneIcon size={13} className="text-[#c89b3c]" />
              <span className="hidden md:inline">公告</span>
            </button>
          )}

          {onShowAlgorithm && (
            <button
              onClick={onShowAlgorithm}
              title="查看分组算法原理"
              className="inline-flex items-center gap-1 rounded-lg border border-slate-400/15 bg-[#121826] px-2.5 py-1.5 text-xs text-slate-300 hover:border-[#c89b3c]/45 hover:text-[#f3e4bc]"
            >
              <BookIcon size={13} className="text-[#c89b3c]" />
              <span className="hidden md:inline">算法</span>
            </button>
          )}

          {onShowAdmin && (
            <button
              onClick={onShowAdmin}
              title={isAdmin ? '管理员已登录（点击管理）' : '管理员登录'}
              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs transition-colors ${
                isAdmin
                  ? 'border-emerald-400/40 bg-emerald-400/10 text-emerald-300'
                  : 'border-slate-400/15 bg-[#121826] text-slate-400 hover:border-[#c89b3c]/45 hover:text-[#f3e4bc]'
              }`}
            >
              {isAdmin ? <UnlockIcon size={13} /> : <LockIcon size={13} />}
              <span className="hidden lg:inline">
                {isAdmin ? '管理员' : '登录'}
              </span>
            </button>
          )}

          <a
            href="/tools/"
            target="_blank"
            rel="noopener"
            className="hidden rounded-lg border border-slate-400/15 bg-[#121826] px-2.5 py-1.5 text-xs text-slate-400 transition-colors hover:border-[#c89b3c]/40 hover:text-[#f3e4bc] sm:inline-flex"
          >
            工具箱 ↗
          </a>
        </div>
      </div>
    </header>
  );
}
