import type { Position, TierKey } from '@/data/players';

/**
 * 位置视觉元信息（全站唯一来源）
 */
export const POSITION_META: Record<
  Position,
  { zh: string; short: string; color: string; bg: string; border: string }
> = {
  top: {
    zh: '上单',
    short: '上',
    color: '#e59a6a',
    bg: 'rgba(229, 154, 106, 0.14)',
    border: 'rgba(229, 154, 106, 0.30)',
  },
  jungle: {
    zh: '打野',
    short: '野',
    color: '#4fd1c5',
    bg: 'rgba(79, 209, 197, 0.14)',
    border: 'rgba(79, 209, 197, 0.30)',
  },
  mid: {
    zh: '中单',
    short: '中',
    color: '#b79cf7',
    bg: 'rgba(183, 156, 247, 0.14)',
    border: 'rgba(183, 156, 247, 0.30)',
  },
  adc: {
    zh: 'AD',
    short: 'AD',
    color: '#f29cb0',
    bg: 'rgba(242, 156, 176, 0.14)',
    border: 'rgba(242, 156, 176, 0.30)',
  },
  support: {
    zh: '辅助',
    short: '辅',
    color: '#7cc4fa',
    bg: 'rgba(124, 196, 250, 0.14)',
    border: 'rgba(124, 196, 250, 0.30)',
  },
};

/**
 * 档位视觉样式：对应官方 LOL 段位徽章（本地化存放在 public/tiers/）
 * 注意：Tailwind 3 仅支持 5 的倍数透明度（/10 /15 /20 /25 /30 /40 /50...），切勿使用 /12 /14 /18 等。
 */
export const TIER_STYLE: Record<
  TierKey,
  {
    code: string;
    emblem: string;
    emblemAlt: string;
    glow: string;
    barColor: string;
    badgeClass: string;
    chipClass: string;
    dotColor: string;
    lockedClass: string;
    cardBorder: string;
  }
> = {
  hangbaole: {
    code: '王者',
    emblem: '/tiers/challenger.png',
    emblemAlt: '最强王者段位徽章',
    glow: 'rgba(245, 198, 92, 0.28)',
    barColor: 'linear-gradient(90deg, #38bdf8, #fcd34d)',
    badgeClass:
      'bg-amber-400/15 text-amber-200 border border-amber-300/45 shadow-[0_0_16px_-8px_rgba(251,191,36,0.85)]',
    chipClass: 'bg-amber-400/15 text-amber-200 border border-amber-300/40',
    dotColor: '#fcd34d',
    lockedClass: 'bg-amber-400/20 text-amber-100 border-amber-300/55',
    cardBorder: 'rgba(252, 211, 77, 0.35)',
  },
  hang: {
    code: '宗师',
    emblem: '/tiers/grandmaster.png',
    emblemAlt: '傲世宗师段位徽章',
    glow: 'rgba(249, 115, 22, 0.24)',
    barColor: 'linear-gradient(90deg, #dc2626, #fb923c)',
    badgeClass: 'bg-orange-400/15 text-orange-200 border border-orange-300/40',
    chipClass: 'bg-orange-400/15 text-orange-200 border border-orange-300/35',
    dotColor: '#fb923c',
    lockedClass: 'bg-orange-400/20 text-orange-100 border-orange-300/55',
    cardBorder: 'rgba(251, 146, 60, 0.30)',
  },
  dingji: {
    code: '钻石',
    emblem: '/tiers/diamond.png',
    emblemAlt: '璀璨钻石段位徽章',
    glow: 'rgba(129, 140, 248, 0.24)',
    barColor: 'linear-gradient(90deg, #6366f1, #93c5fd)',
    badgeClass: 'bg-indigo-400/15 text-indigo-200 border border-indigo-300/40',
    chipClass: 'bg-indigo-400/15 text-indigo-200 border border-indigo-300/35',
    dotColor: '#a5b4fc',
    lockedClass: 'bg-indigo-400/20 text-indigo-100 border-indigo-300/50',
    cardBorder: 'rgba(165, 180, 252, 0.28)',
  },
  renshangren: {
    code: '翡翠',
    emblem: '/tiers/emerald.png',
    emblemAlt: '流光翡翠段位徽章',
    glow: 'rgba(52, 211, 153, 0.22)',
    barColor: 'linear-gradient(90deg, #10b981, #6ee7b7)',
    badgeClass: 'bg-emerald-400/15 text-emerald-200 border border-emerald-300/40',
    chipClass: 'bg-emerald-400/15 text-emerald-200 border border-emerald-300/30',
    dotColor: '#6ee7b7',
    lockedClass: 'bg-emerald-400/20 text-emerald-100 border-emerald-300/50',
    cardBorder: 'rgba(110, 231, 183, 0.26)',
  },
  npc: {
    code: '白金',
    emblem: '/tiers/platinum.png',
    emblemAlt: '华贵铂金段位徽章',
    glow: 'rgba(45, 212, 191, 0.20)',
    barColor: 'linear-gradient(90deg, #0d9488, #5eead4)',
    badgeClass: 'bg-teal-400/15 text-teal-200 border border-teal-300/35',
    chipClass: 'bg-teal-400/10 text-teal-200 border border-teal-300/30',
    dotColor: '#5eead4',
    lockedClass: 'bg-teal-400/20 text-teal-100 border-teal-300/45',
    cardBorder: 'rgba(94, 234, 212, 0.24)',
  },
  lawanle: {
    code: '黄金',
    emblem: '/tiers/gold.png',
    emblemAlt: '荣耀黄金段位徽章',
    glow: 'rgba(202, 138, 4, 0.20)',
    barColor: 'linear-gradient(90deg, #a16207, #fde047)',
    badgeClass: 'bg-yellow-500/15 text-yellow-200 border border-yellow-400/35',
    chipClass: 'bg-yellow-500/10 text-yellow-200 border border-yellow-400/30',
    dotColor: '#fde047',
    lockedClass: 'bg-yellow-500/20 text-yellow-100 border-yellow-400/45',
    cardBorder: 'rgba(250, 204, 21, 0.22)',
  },
  renji: {
    code: '黑铁',
    emblem: '/tiers/iron.png',
    emblemAlt: '坚韧黑铁段位徽章',
    glow: 'rgba(148, 163, 184, 0.14)',
    barColor: 'linear-gradient(90deg, #64748b, #94a3b8)',
    badgeClass: 'bg-slate-400/15 text-slate-300 border border-slate-400/30',
    chipClass: 'bg-slate-400/10 text-slate-300 border border-slate-400/25',
    dotColor: '#94a3b8',
    lockedClass: 'bg-slate-400/20 text-slate-100 border-slate-300/45',
    cardBorder: 'rgba(148, 163, 184, 0.20)',
  },
  songbaoxianren: {
    code: '无段',
    emblem: '/tiers/unranked.svg',
    emblemAlt: '无段位徽章',
    glow: 'rgba(100, 116, 139, 0.10)',
    barColor: 'linear-gradient(90deg, #475569, #64748b)',
    badgeClass: 'bg-slate-700/45 text-slate-300 border border-slate-500/35',
    chipClass: 'bg-slate-700/40 text-slate-300 border border-slate-500/30',
    dotColor: '#64748b',
    lockedClass: 'bg-slate-600/45 text-slate-200 border-slate-400/45',
    cardBorder: 'rgba(100, 116, 139, 0.22)',
  },
};
