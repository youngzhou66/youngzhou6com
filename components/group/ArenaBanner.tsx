import { CHAMPIONS_DATA } from '@/data/champions';
import { SHOW_INTERNAL_STATS } from '@/lib/features';
import styles from './arena.module.css';

export default function ArenaBanner() {
  return (
    <>
      <nav className={styles.nav} aria-label="站点导航">
        <span className={styles.brand}>Youngzhou6</span>
        <a href="#group-history">分组历史</a>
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
          5V5 <span /> PATCH {CHAMPIONS_DATA.patch}
        </div>
        <h1>LOL 智能分组</h1>
        <p>选出 10 位玩家，按位置平衡两队实力，自动抽取不重复英雄。</p>
      </header>
    </>
  );
}
