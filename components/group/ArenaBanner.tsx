import Link from 'next/link';
import { CHAMPIONS_DATA } from '@/data/champions';
import { SHOW_INTERNAL_STATS } from '@/lib/features';
import type { GameMode } from '@/lib/grouping/haidou';
import styles from './arena.module.css';

interface ArenaBannerProps {
  mode?: GameMode;
}

export default function ArenaBanner({ mode = 'rift' }: ArenaBannerProps) {
  const isHaidou = mode === 'haidou';

  return (
    <>
      <nav className={styles.nav} aria-label="站点导航">
        <Link href="/" className={styles.brand}>
          Youngzhou6
        </Link>
        <Link
          href="/"
          className={!isHaidou ? 'font-semibold text-[#5eead4]' : undefined}
          aria-current={!isHaidou ? 'page' : undefined}
        >
          峡谷 5v5
        </Link>
        <Link
          href="/haidou"
          className={isHaidou ? 'font-semibold text-[#5eead4]' : undefined}
          aria-current={isHaidou ? 'page' : undefined}
        >
          海斗
        </Link>
        <a href="#group-history">{isHaidou ? '海斗历史' : '分组历史'}</a>
        {SHOW_INTERNAL_STATS && (
          <a href="/stats" target="_blank" rel="noopener">
            内战战绩
          </a>
        )}
        <a href="/tools/" target="_blank" rel="noopener">
          工具箱 ↗
        </a>
      </nav>
      <header className={styles.banner}>
        <div className={styles.patch}>
          {isHaidou ? (
            <>
              HAIDOU 5V5 <span /> NO LANE · NO DRAW
            </>
          ) : (
            <>
              5V5 <span /> PATCH {CHAMPIONS_DATA.patch}
            </>
          )}
        </div>
        <h1>{isHaidou ? '海斗智能分组' : 'LOL 智能分组'}</h1>
        <p>
          {isHaidou
            ? '选出 10 位玩家，按海斗专属无位置评级平衡两队，战绩独立统计。'
            : '选出 10 位玩家，按位置平衡两队实力，自动抽取不重复英雄。'}
        </p>
      </header>
    </>
  );
}
