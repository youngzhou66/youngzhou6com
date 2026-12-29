'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { XIcon } from '@/components/ui/Icons';

interface AnnouncementModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AnnouncementModal({
  isOpen,
  onClose,
}: AnnouncementModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 16 }}
            transition={{ duration: 0.2 }}
            className="glass-strong rounded-2xl p-6 max-w-xl w-full max-h-[85vh] overflow-y-auto"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-4 flex items-start justify-between gap-4 border-b border-[#c89b3c]/20 pb-3">
              <div>
                <h3 className="font-display text-xl text-[#f5f0e6]">版本公告</h3>
                <p className="mt-1 text-xs text-slate-400">
                  当前版本 v2.6.0 · 2026-12-29
                </p>
              </div>
              <button
                onClick={onClose}
                aria-label="关闭公告"
                className="flex-shrink-0 rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
              >
                <XIcon size={18} />
              </button>
            </div>

            <div className="space-y-3">
              <div className="rounded-xl border border-[#c89b3c]/45 bg-[#c89b3c]/[0.08] p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-[#f3e4bc]">
                    v2.6.0 · 2026-12-29
                  </span>
                  <span className="rounded-full border border-[#c89b3c]/45 bg-[#c89b3c]/20 px-2 py-0.5 text-[10px] font-semibold text-[#f3e4bc]">
                    大改版喵
                  </span>
                </div>

                <p className="mt-2 text-xs text-slate-200">
                  叮咚～这回不只是换皮肤啦！整个小站直接按 LCK 赛事黑金标准脱胎换骨，开黑仪式感拉满喵！
                </p>

                <div className="mt-3 text-xs font-semibold text-[#e6c678]">
                  视觉与骨相全面重塑
                </div>
                <ul className="mt-1.5 list-inside list-disc space-y-1 text-sm text-slate-300">
                  <li>
                    <span className="text-white">LCK / Riot 赛事黑金风</span>
                    ：全面切换曜石黑底 + 哑光海克斯鎏金主调 + 1px 暗金发丝线，砍掉占屏旧横幅，顶栏吸顶更利落
                  </li>
                  <li>
                    <span className="text-white">双栏开黑大厅工作台</span>
                    ：左边选人名册（直接展示每位大佬的招牌最高位置与段位徽章），右边吸顶停靠「10 人实时入场槽位 + 规则设置 + 鎏金开战按钮」，选谁就啪地进坑位
                  </li>
                  <li>
                    <span className="text-white">赛事级对称对位转播板</span>
                    ：告别两张各摆各的列表！蓝方左、红方右、中轴五路标出单路分差，英雄头像更大更清楚，还新增
                    <span className="text-[#f3e4bc]">「一键复制文字发群」</span>
                  </li>
                  <li>
                    <span className="text-white">底部数据中心 Tabs</span>
                    ：把分组历史、对局统计、抽签数据、档次对照表统一收进标签面板，告别几千像素超长滚动；海斗页同步焕新
                  </li>
                  <li>
                    <span className="text-white">英雄数据刷新</span>
                    ：同步至 OP.GG 最新快照（Patch 16.24 · 上单 63 / 打野 62 / 中单 54 / AD 41 / 辅助 46）
                  </li>
                </ul>
              </div>

              <div className="rounded-xl border border-slate-400/20 bg-white/[0.02] p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-slate-200">
                    v2.5.0 · 2026-12-23
                  </span>
                </div>

                <p className="mt-2 text-xs text-slate-300">
                  叮咚～爱打海克斯大乱斗的小伙伴有福啦，海斗专属抽签与独立战绩正式开张喵！
                </p>

                <div className="mt-3 text-xs font-semibold text-teal-200">
                  全新海斗 5v5 模式
                </div>
                <ul className="mt-1.5 list-inside list-disc space-y-1 text-sm text-slate-300">
                  <li>
                    <span className="text-white">独立入口上线</span>
                    ：顶栏新增「峡谷 5v5 / 海斗」切换，直达{' '}
                    <span className="text-teal-200">/haidou</span>，链接直接甩群里就能开组
                  </li>
                  <li>
                    <span className="text-white">专属无位置评级</span>
                    ：海斗不再看五路和位置权重，目前先全员默认{' '}
                    <span className="text-teal-200">NPC（100 ELO）</span>
                    ，以后按大家海斗表现单独调级
                  </li>
                  <li>
                    <span className="text-white">纯分队更清爽</span>
                    ：不锁位置、不抽英雄，精确枚举全部 <span className="text-white">126 种</span> 5v5 切分，继续支持「必须同队 / 不要同队」约束
                  </li>
                  <li>
                    <span className="text-white">战绩完全隔离</span>
                    ：海斗历史、管理员结算、玩家胜率、最佳队友 / 最难对手全部和峡谷分开算，互不污染数据
                  </li>
                </ul>
              </div>

              <div className="rounded-xl border border-teal-400/20 bg-teal-400/[0.03] p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-teal-200">
                    v2.4.0 · 2026-12-22
                  </span>
                </div>

                <p className="mt-2 text-xs text-slate-300">
                  叮咚～小站悄悄洗了个澡，顺便换了个新班底继续陪大家开黑喵！
                </p>

                <div className="mt-3 text-xs font-semibold text-teal-200">
                  颜值大翻新
                </div>
                <ul className="mt-1.5 list-inside list-disc space-y-1 text-sm text-slate-300">
                  <li>
                    <span className="text-white">告别“三套衣服叠穿”</span>
                    ：把之前打架的几代样式彻底理顺，现在全站统一冷静暗色 + 青色主调啦
                  </li>
                  <li>
                    <span className="text-white">档位色不再跟红蓝队撞衫</span>
                    ：换成 <span className="text-amber-200">S+ ~ F</span> 金 / 翠 / 灰阶梯色，蓝方队伍卡里终于不炸出一堆大红块咯
                  </li>
                  <li>
                    <span className="text-white">图标与文字更顺眼</span>
                    ：杂乱 emoji 换成统一的极简 SVG 小图标，偏暗的小字也提亮了，眯着眼也能看清
                  </li>
                  <li>
                    <span className="text-white">一眼看懂局势</span>
                    ：结果区新增蓝红胜算对比条、精简多余说明；档次对照表也改成 8 档齐刷刷一排
                  </li>
                </ul>

                <div className="mt-3 text-xs font-semibold text-teal-200">
                  幕后换班啦
                </div>
                <ul className="mt-1.5 list-inside list-disc space-y-1 text-sm text-slate-300">
                  <li>
                    小站的主要“打工喵”从{' '}
                    <span className="text-slate-100">DeepSeek Harness（DeepSeek Flash）</span>{' '}
                    交接给{' '}
                    <span className="text-teal-200">
                      Google Antigravity（Gemini Helium）
                    </span>
                    ，以后继续一起打磨界面、陪大家快乐内战喵～
                  </li>
                </ul>
              </div>
              <div className="rounded-xl border border-sky-500/30 bg-sky-500/5 p-4">
                <div className="text-sm font-bold text-sky-300">
                  🎉 v2.3 · 2026-12-08
                </div>
                <div className="mt-2 text-[11px] font-semibold text-gray-300">界面</div>
                <ul className="list-disc list-inside space-y-1 text-gray-400 text-sm mt-1">
                  <li>
                    「📈 升降级历史」挪到<span className="text-white">玩家实际胜率正下方</span>
                    ，和战绩对照着看
                  </li>
                  <li>
                    玩家名后缀 <span className="text-emerald-300">↑ 绿</span> /
                    <span className="text-rose-300">↓ 红</span> 箭头 = 最近一次调级方向，
                    <span className="text-white">鼠标悬停</span>看完整调整记录
                  </li>
                  <li>玩家胜率表可点表头「场次 / 胜率 / 均加权」排序</li>
                </ul>

                <div className="mt-3 text-[11px] font-semibold text-gray-300">调级</div>
                <ul className="list-disc list-inside space-y-1 text-gray-400 text-sm mt-1">
                  <li>
                    <span className="text-emerald-300">↑</span> 夜行少女 上单：
                    顶级 → <span className="text-white">夯</span>
                  </li>
                  <li>
                    <span className="text-emerald-300">↑</span> 青衫持刹那 上单 / 中单：
                    NPC → <span className="text-white">人上人</span>
                  </li>
                  <li>
                    <span className="text-emerald-300">↑</span> 万一赢了呢（牛至）打野：
                    NPC → <span className="text-white">顶级</span>
                  </li>
                  <li>
                    <span className="text-emerald-300">↑</span> 吕庚辰（辰）辅助：
                    人上人 → <span className="text-white">顶级</span>
                  </li>
                  <li>
                    <span className="text-emerald-300">↑</span> 你的笑点好低（卢超）上单 / 中单：
                    人上人 → <span className="text-white">顶级</span>
                  </li>
                  <li>
                    <span className="text-rose-300">↓</span> 孤独娱乐 中单：
                    人上人 → <span className="text-white">NPC</span>
                  </li>
                  <li>
                    <span className="text-rose-300">↓</span> 待到山花烂漫时 上单：
                    NPC → <span className="text-white">拉完了</span>
                  </li>
                </ul>

                <div className="mt-3 text-[11px] font-semibold text-gray-300">数据</div>
                <ul className="list-disc list-inside space-y-1 text-gray-400 text-sm mt-1">
                  <li>
                    英雄池更新（OP.GG 16.23：上单 61 / 打野 63 / 中单 53 / AD 38 / 辅助 46）
                  </li>
                </ul>
              </div>
              <div className="rounded-xl border border-violet-500/30 bg-violet-500/5 p-4">
                <div className="text-sm font-bold text-violet-300">
                  🎉 v2.2 · 2026-12-05
                </div>
                <ul className="list-disc list-inside space-y-1.5 text-gray-400 text-sm mt-2">
                  <li>
                    新增玩家 <span className="text-white">兔哥</span>，标签
                    <span className="text-amber-300">「黄色怪叫兔」</span>、
                    <span className="text-amber-300">「再次抽象」</span>
                  </li>
                  <li>
                    兔哥评级：上单 👾 人机(40) · 打野 / 中单 🤖 NPC(100) ·
                    AD / 辅助 ⭐ 人上人(130)
                  </li>
                  <li>
                    英雄数据更新到 OP.GG <span className="text-white">Patch 16.23</span>
                    （上单 59 / 打野 63 / 中单 53 / AD 38 / 辅助 46）
                  </li>
                </ul>
              </div>
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-4">
                <div className="text-sm font-bold text-emerald-300">
                  🎉 v2.1 · 2026-11-30
                </div>
                <ul className="list-disc list-inside space-y-1.5 text-gray-400 text-sm mt-2">
                  <li>
                    新增<span className="text-white">📈 升降级历史</span>
                    （页面最下方）：按日期分组，绿色 <span className="text-emerald-300">↑ 升级</span>、
                    红色 <span className="text-rose-300">↓ 降级</span>，
                    直接能看出谁什么时候被抬了、被砍了
                  </li>
                  <li>
                    <span className="text-white">临江边</span> 加标签
                    <span className="text-amber-300">「送包客服」</span>
                    ，打野 / AD 从「拉完了」降级为<span className="text-white">「人机」</span>
                  </li>
                </ul>
              </div>
              <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-4">
                <div className="text-sm font-bold text-amber-300">
                  🎉 v2.0 · 2026-11-28
                </div>
                <ul className="list-disc list-inside space-y-1.5 text-gray-400 text-sm mt-2">
                  <li>
                    <span className="text-white">管理员结算</span>
                    ：页面底部「管理员登录」后，可以给每场抽签记录
                    <span className="text-white">蓝队胜 / 红队胜</span>
                    （改判点「取消」）
                  </li>
                  <li>
                    新增<span className="text-white">📊 对局统计</span>：玩家实际胜率、
                    各位置胜率、连胜连败、最佳队友、最难对手、英雄胜率
                    <span className="text-white">（只算真的打了的局）</span>
                    ——和抽签次数分开统计
                  </li>
                  <li>
                    玩家胜率表支持<span className="text-white">点击表头排序</span>
                    ：点「场次 / 胜率 / 均加权」切换 降序 → 升序 → 默认，表头有 ▲▼ 提示
                  </li>
                  <li>
                    默认排序用<span className="text-white">贝叶斯平均</span>
                    <span className="text-white/70">
                      （综合分 = (胜场 + 1.5) / (场次 + 3)，胜率向 50% 收缩）
                    </span>
                    ：3 场的先验，避免「只打了 1 场还赢了」的 100% 压过 7 场 5 胜的 71%
                  </li>
                  <li>
                    分组历史默认只看<span className="text-white">已结算</span>的对局，
                    可切「待结算 / 全部」；赢的一方用蓝/红底色高亮，输的一方压暗
                  </li>
                  <li>
                    新增<span className="text-white">🎲 抽签数据</span>
                    区块（位置分布、英雄出场），默认按已结算统计，可切全部抽签
                  </li>
                  <li>
                    重新抽英雄也会记一条，带<span className="text-white">「重抽」</span>标记
                  </li>
                  <li>
                    英雄卡改成<span className="text-white">卡片式</span>
                    ：3 个英雄排一行、名字固定两行高度（不会一高一低），
                    名字下方是胜率 · 登场率
                  </li>
                  <li>
                    英雄名统一为<span className="text-white">官方称号</span>
                    （如「蒙多」→「祖安狂人」），和旧数据保持一致
                  </li>
                  <li>
                    修掉几处统计 bug：队友/对手场次虚高（4 局显示成 30 场）、
                    同队队友重复计数
                  </li>
                  <li>
                    字体子集按全部文案重新生成，
                    <span className="text-white">不再出现个别字变黑体</span>
                  </li>
                  <li>
                    版本公告<span className="text-white">只在新版本第一次打开时弹</span>
                    ，关掉后不再打扰
                  </li>
                </ul>
              </div>

              <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-4">
                <div className="text-sm font-bold text-cyan-300">
                  🆕 v1.8.4 · 2026-11-27
                </div>
                <ul className="list-disc list-inside space-y-1.5 text-gray-400 text-sm mt-2">
                  <li>
                    「分组历史」从弹窗<span className="text-white">搬到页面底部</span>
                    （档次对照表下面），不用再点开，直接往下滚就能看到
                  </li>
                  <li>
                    记录改为<span className="text-white">服务端共享</span>：任何人点一次「开始分组」，
                    所有人刷新页面都能看到这次结果（以前只存在发起者的浏览器里）
                  </li>
                  <li>
                    新增<span className="text-white">英雄记录</span>：每次分组每人抽到哪些英雄也一起存下来，
                    表格右侧直接显示「位置 · 英雄」
                  </li>
                  <li>
                    新增<span className="text-white">英雄出场统计</span>：最近 100 次分组里
                    各英雄被抽到几次、涉及多少人，按次数排序
                  </li>
                  <li>
                    位置统计（每人各位置次数）也在同一块，纯随机期望每档约 20%
                  </li>
                  <li className="text-gray-500">
                    注：本次后端加了新表和新接口，需要跑一次
                    <span className="text-gray-300"> api\deploy-group.cmd </span>
                    才会生效
                  </li>
                </ul>
              </div>

              <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-4">
                <div className="text-sm font-bold text-cyan-300">
                  v1.8.3 · 2026-11-27
                </div>
                <ul className="list-disc list-inside space-y-1.5 text-gray-400 text-sm mt-2">
                  <li>
                    修复抽签英雄卡：<span className="text-white">长英雄名不再被截断</span>
                    ——「弗雷尔卓德之心」「诺克萨斯之手」「德玛西亚之力」这类
                    6~7 字原名现在能完整显示
                  </li>
                  <li>
                    卡片重新排版：图标 36 → 32px，名字 12 → 11px 且允许换行，
                    统计标签缩成「胜 52.3%」「登 8.1%」，把宽度让给名字
                  </li>
                  <li>
                    每人抽到 3 个英雄时不再挤成 3 列（改为 2 列换行），
                    避免卡片太窄又把名字压回两个字
                  </li>
                </ul>
              </div>

              <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-4">
                <div className="text-sm font-bold text-cyan-300">
                  v1.8.2 · 2026-11-27
                </div>
                <ul className="list-disc list-inside space-y-1.5 text-gray-400 text-sm mt-2">
                  <li>
                    <span className="text-white">玩家评级微调</span>（按近期表现）：
                  </li>
                  <li className="pl-4">
                    夜行少女 · 上单：人上人 → <span className="text-white">顶级</span>（升）
                  </li>
                  <li className="pl-4">
                    孤独娱乐（白虎）· 上单：人上人 → <span className="text-white">NPC</span>（降）
                  </li>
                  <li className="pl-4">
                    10子 · AD：NPC → <span className="text-white">拉完了</span>（降）
                  </li>
                  <li className="pl-4">
                    万一赢了呢 · 辅助：人上人 → <span className="text-white">NPC</span>（降）
                  </li>
                  <li>
                    新增玩家 <span className="text-white">懒无止境</span>
                    （标签「俊生」）：上单 / 打野 夯爆了，中单 / AD / 辅助 夯
                  </li>
                  <li>
                    玩家名单 <span className="text-white">48 → 49 人</span>；
                    英雄评级同步到 OP.GG <span className="text-white">Patch 16.23</span>
                  </li>
                </ul>
              </div>

              <div className="rounded-xl border border-amber-500/30 bg-amber-500/[0.07] p-4">
                <div className="flex items-center gap-2 text-sm font-bold text-amber-300">
                  🧪 v1.8.1-flash · 2026-10-22
                  <span className="rounded border border-amber-400/40 bg-amber-400/10 px-1.5 py-0.5 text-[10px] font-normal">
                    测试版
                  </span>
                </div>
                <ul className="list-disc list-inside space-y-1.5 text-gray-400 text-sm mt-2">
                  <li>
                    新增<span className="text-white">「内战战绩」</span>：在「分组与英雄设置」
                    上方，默认收起，展开才加载数据，不挡分组流程
                  </li>
                  <li>
                    <span className="text-white">选手看板</span>：评分 / 胜率 / KDA / 补刀卡片，
                    按评分自动排名；带可排序排行榜（按评分 / 胜率 / KDA / CS 每分钟）
                  </li>
                  <li>
                    <span className="text-white">战绩看板</span>：对局按时间倒序，点任意一局看详情
                  </li>
                  <li>
                    对局详情：蓝红双方分区、<span className="text-white">装备</span>、
                    <span className="text-white">符文</span>、<span className="text-white">BAN</span>、
                    MVP / SVP、表现徽章（三杀 / 四杀 / 五杀 / 超神 / 一血）、
                    全场第一（伤害 / 承伤 / 经济 / 补刀 / 击杀）
                  </li>
                  <li>
                    数据来自本地<span className="text-white">上传工具</span>（只读英雄联盟客户端战绩，
                    不碰游戏），一局只需一个人传，重复上传自动去重
                  </li>
                  <li>
                    视觉换成<span className="text-white">海克斯风</span>（深底 + 金 / 青），
                    卡片每页 12 位、排行榜每页 20 名、对局每页 20 局
                  </li>
                  <li>
                    <span className="text-amber-300">这是测试版本</span>：功能与样式还会继续迭代，
                    发现数据不对或样式问题直接群里说
                  </li>
                </ul>
              </div>

              <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-4">
                <div className="text-sm font-bold text-cyan-300">
                  v1.81 · 2026-10-21
                </div>
                <ul className="list-disc list-inside space-y-1.5 text-gray-400 text-sm mt-2">
                  <li>
                    视觉改版：卡片换成<span className="text-white">毛玻璃</span>
                    （半透明 + 模糊 + 顶部高光），背景光斑重做为青 / 靛 / 品红三色
                  </li>
                  <li>
                    字体：标题换成<span className="text-white">站酷庆科黄油体</span>，
                    ELO / 胜率等数字改用等宽字体对齐；不再请求 Google Fonts，国内首屏更快
                  </li>
                  <li>
                    排版：主标题 48 → 60px，队伍名 24 → 30px，卡片与按钮的层级对比更清楚
                  </li>
                  <li>无障碍：补上键盘焦点样式，并尊重系统的「减少动效」设置</li>
                </ul>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                <div className="text-sm font-bold text-gray-200">
                  v1.8 · 2026-10-21
                </div>
                <ul className="list-disc list-inside space-y-1.5 text-gray-400 text-sm mt-2">
                  <li>
                    英雄池调整为 4 种：本位置全池 /
                    <span className="text-white">T0~T2（版本强势）</span> /
                    <span className="text-white">T0~T3（版本相对主流）</span> /
                    <span className="text-white">T4~T5（版本下水道）</span>
                  </li>
                  <li>
                    更名：原「Tier 1~2」→「T0~T2（版本强势）」
                    （判断条件一直是 tier ≤ 2，T0 本来就包含在内）；
                    原「全英雄」→「本位置全池」（仍然只抽本位置英雄）
                  </li>
                  <li>
                    新增「T0~T3（版本相对主流）」与「T4~T5（版本下水道）」两档，
                    去掉「热门前 20」
                  </li>
                </ul>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                <div className="text-sm font-bold text-gray-200">
                  v1.7.2 · 2026-10-21
                </div>
                <ul className="list-disc list-inside space-y-1.5 text-gray-400 text-sm mt-2">
                  <li>
                    玩家名单新增 4 位成员：<span className="text-white">橙子多多l</span>、
                    <span className="text-white">你会等待还是离开</span>（红温小海）、
                    <span className="text-white">嘉然说她喜欢猫</span>（二刺螈）、
                    <span className="text-white">救我我还能奶</span>（L7）
                  </li>
                  <li>
                    <span className="text-white">夜行少女</span>：打野 拉完了 → 人上人，中单 人上人 → 顶级
                  </li>
                  <li>
                    <span className="text-white">青衫持刹那</span>：中单 人上人 → NPC，AD 人上人 → 顶级
                  </li>
                  <li>
                    <span className="text-white">孤独娱乐</span>：上单 NPC → 人上人，辅助 NPC → 人上人
                  </li>
                  <li>
                    <span className="text-white">许天麒</span>：打野 拉完了 → 人上人
                  </li>
                  <li>
                    <span className="text-white">你会等待还是离开</span>：中单与打野档位互换
                    （中单 顶级 → NPC，打野 NPC → 顶级）
                  </li>
                  <li>
                    <span className="text-white">羊羊</span> 标签由「羊羊」改为「扫羊」
                  </li>
                  <li>
                    英雄数据更新到 OP.GG <span className="text-white">Patch 16.20</span>
                    （单双排 · 全服 · 翡翠+ · 2026-10-10）
                  </li>
                </ul>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                <div className="text-sm font-bold text-gray-200">
                  v1.7 · 2026-09-16
                </div>
                <ul className="list-disc list-inside space-y-1.5 text-gray-400 text-sm mt-2">
                  <li>
                    选人页新增搜索框：按玩家 id 实时过滤，大小写不敏感，
                    支持空格分词（如「状态 一换一」）
                  </li>
                  <li>
                    新增标签筛选栏：列出当前名单里出现过的标签，点击即筛、可多选
                  </li>
                  <li>
                    搜索词与标签之间取<span className="text-white">交集</span>（越筛越窄），
                    可组合使用；带实时匹配计数与「重置筛选」
                  </li>
                  <li>搜索只影响展示，不会改变你已经选中的玩家</li>
                </ul>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                <div className="text-sm font-bold text-gray-200">
                  v1.6 · 2026-09-15
                </div>
                <ul className="list-disc list-inside space-y-1.5 text-gray-400 text-sm mt-2">
                  <li>
                    新增玩家标签：常驻成员的标签写在 data/players.ts（跟着 git 走），
                    临时玩家在「➕ 添加玩家」时选；选人页与结果页都会显示
                  </li>
                  <li>
                    预设标签：咕咕嘎嘎 / 精英咕咕嘎嘎 / ikun翡翠兄弟 / ikun战神 / 再次抽象 / 水豚噜噜，
                    也可输入自定义标签；配色统一成青色调
                  </li>
                  <li>
                    标签只做识别用，<span className="text-white">不影响分组算法</span>；
                    想“不要同队”请用「同队约束」
                  </li>
                  <li>
                    选人页玩家卡片改为统一尺寸（132×72），名字长短、有无标签都不影响卡片大小；
                    多标签只显示第一个，多余用 +N，悬停可看全部
                  </li>
                  <li>玩家名长度上限调整为 8 字，超长自动省略号并显示全名</li>
                  <li>
                    临时玩家改为存在你自己的浏览器里，刷新不丢；
                    选人页新增管理区块，支持逐个删除与一键全部删除
                  </li>
                  <li>
                    修复重名隐患：玩家名是选中 / 位置锁定 / 同队约束 / 英雄抽取的主键，
                    现在添加重名会明确报错
                  </li>
                </ul>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                <div className="text-sm font-bold text-gray-200">
                  v1.5.1 · 2026-09-15
                </div>
                <ul className="list-disc list-inside space-y-1.5 text-gray-400 text-sm mt-2">
                  <li>
                    修复胜率显示方向：曾误用分差绝对值，导致蓝方胜率恒不低于 50%
                  </li>
                  <li>
                    说明补全：加权 ELO 阈值只管“队伍总分差”，无位置锁定时算法几乎总能凑出
                    总分差 ≈ 0，滑杆平时拉大拉小结果一样；总分为 0 也不等于每条路都公平
                  </li>
                </ul>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                <div className="text-sm font-bold text-gray-200">
                  v1.5 · 2026-09-15
                </div>
                <ul className="list-disc list-inside space-y-1.5 text-gray-400 text-sm mt-2">
                  <li>
                    档位 ELO 重新标定，相邻档位统一相差 30 分，对应单人胜率约 54%
                  </li>
                  <li>
                    修掉旧刻度里两个“相当于抛硬币”的 10 分档：夯爆了 / 夯、拉完了 / 人机
                  </li>
                  <li>
                    新刻度：220 / 190 / 160 / 130 / 100 / 70 / 40（位置权重与默认 10% 阈值不变）
                  </li>
                  <li>结果卡片新增估算胜率，双方胜算一眼可见</li>
                </ul>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                <div className="text-sm font-bold text-gray-200">
                  v1.4 · 2026-09-10
                </div>
                <ul className="list-disc list-inside space-y-1.5 text-gray-400 text-sm mt-2">
                  <li>
                    新增 ELO 位置权重：上单 / AD 0.95，中单 / 打野 1.05，辅助 1.00
                  </li>
                  <li>
                    智能平衡模式改为按加权 ELO 计算蓝红分差，让阵容强度评估更贴近实际对局价值
                  </li>
                  <li>默认加权 ELO 差值阈值由 15% 收紧到 10%</li>
                  <li>队伍卡片同时展示原始 ELO 与加权 ELO，方便核对计算过程</li>
                  <li>真随机模式仍只保证阵容结构合法，不参与 ELO 平衡</li>
                </ul>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                <div className="text-sm font-bold text-gray-200">
                  v1.3 · 2026-09-09
                </div>
                <ul className="list-disc list-inside space-y-1.5 text-gray-400 text-sm mt-2">
                  <li>
                    新增同队约束：支持为任意两名玩家设置“必须同队”或“不要同队”
                  </li>
                  <li>智能平衡与真随机两种模式均严格遵守同队约束</li>
                  <li>
                    根路径直达分组工具；拆分页面与算法模块，并新增自动化测试覆盖核心算法
                  </li>
                </ul>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                <div className="text-sm font-bold text-gray-200">
                  v1.2 · 2026-09-08
                </div>
                <ul className="list-disc list-inside space-y-1.5 text-gray-400 text-sm mt-2">
                  <li>
                    重构分组算法：先随机分配位置，ELO
                    只负责蓝红均衡，不再把人固定推到弱位置
                  </li>
                  <li>保留位置锁定与真随机模式</li>
                  <li>更新 OP.GG 英雄榜与 Tier 评级快照</li>
                </ul>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                <div className="text-sm font-bold text-gray-200">
                  v1.1 · 2026-09-04
                </div>
                <ul className="list-disc list-inside space-y-1.5 text-gray-400 text-sm mt-2">
                  <li>新增分组后按位置直接抽取英雄</li>
                  <li>英雄榜以构建时快照保存，不依赖 OP.GG 实时接口</li>
                  <li>全场英雄不重复，支持重新抽英雄</li>
                </ul>
              </div>
            </div>

            <button
              onClick={onClose}
              className="mt-5 w-full py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-[#061018] text-sm font-bold transition-colors"
            >
              开始使用
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
