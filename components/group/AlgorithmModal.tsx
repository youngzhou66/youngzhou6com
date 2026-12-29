'use client';

import { AnimatePresence, motion } from 'framer-motion';

import { BookIcon, XIcon } from '@/components/ui/Icons';

interface AlgorithmModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AlgorithmModal({
  isOpen,
  onClose,
}: AlgorithmModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="glass-strong rounded-2xl p-6 max-w-lg w-full max-h-[80vh] overflow-y-auto"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between border-b border-slate-400/15 pb-3">
              <h3 className="font-display flex items-center gap-2 text-xl text-slate-100">
                <BookIcon size={18} className="text-[#e6c678]" />
                算法原理
              </h3>
              <button
                onClick={onClose}
                aria-label="关闭弹窗"
                className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
              >
                <XIcon size={18} />
              </button>
            </div>
            <div className="space-y-4 text-sm leading-relaxed text-slate-300">
              <div>
                <div className="mb-1 font-semibold text-[#e6c678]">目标</div>
                <p className="text-slate-300">
                  把 10 人分成两队，每队 5 人，让两队按位置加权后的 ELO
                  总分尽量接近；
                  同时避免某个玩家总是被安排到同一个弱位置。
                </p>
              </div>

              <div>
                <div className="mb-1 font-semibold text-[#e6c678]">
                  ELO 位置权重
                </div>
                <p className="text-slate-400">
                  分组时会先按玩家所在位置乘以权重，再进行蓝红平衡：
                </p>
                <ul className="mt-2 list-inside list-disc space-y-1 text-slate-400">
                  <li>上单 / AD：×0.95</li>
                  <li>中单 / 打野：×1.05</li>
                  <li>辅助：×1.00</li>
                </ul>
                <p className="mt-2 text-slate-400">
                  页面中的“加权 ELO”就是原始 ELO
                  乘以位置权重后的结果；队伍卡片会同时展示原始 ELO，方便核对。
                </p>
              </div>
              <div>
                <div className="mb-1 font-semibold text-[#e6c678]">步骤</div>
                <ol className="list-inside list-decimal space-y-1 text-slate-400">
                  <li>随机把 10 人匹配到 10 个位置名额（每个位置恰好 2 人）</li>
                  <li>每个位置的两人分别进入蓝方和红方</li>
                  <li>枚举蓝红切分（32 种），用加权 ELO 找到总分差最小的组合</li>
                  <li>
                    满足阈值的阵容里再随机返回一套，避免总出同一种阵容
                  </li>
                </ol>
              </div>
              <div>
                <div className="mb-1 font-semibold text-[#e6c678]">举例</div>
                <p className="text-slate-400">
                  羊羊可打：上单 顶级(160) / 打野 夯(190) / 中单 夯(190) /
                  AD 人上人(130) / 辅助 人上人(130)
                  <br />
                  系统先随机决定他这局打哪个位置，
                  再用他的 ELO 决定进蓝方还是红方，
                  <br />
                  不会因为“打 AD 更容易凑平分差”就总让他打 AD。
                </p>
              </div>
              <div>
                <div className="mb-1 font-semibold text-[#e6c678]">实测结论</div>
                <p className="text-slate-400">
                  5 个位置各 2 人、共 32 种蓝红切分，让“总分差”变成了一个
                  <span className="text-slate-100">很容易精确凑到 0</span> 的子集和问题：
                  无位置锁定时，算法在 300 次尝试内几乎总能找到总分差 ≈ 0 的完美五五开，
                  因此<span className="text-slate-100">默认 10% 阈值实际很少成为约束</span>。
                  <br />
                  反过来说，总分差为 0 也<span className="text-slate-100">不代表每条路都公平</span>——
                  实测最极端的情况下，单路最大分差可达约 158 分（≈ 5 个档位），
                  只是被另一路的反向差距抵消掉了。
                  <br />
                  目前的平衡目标是“队伍总分接近”，想进一步做“对线级公平”，
                  需要把目标函数从总分差改成同时考虑每条路的分差。
                </p>
              </div>
              <div>
                <div className="mb-1 font-semibold text-[#e6c678]">两种模式</div>
                <p className="text-slate-400">
                  <span className="text-slate-100">智能平衡</span>
                  ：随机生成 300 套位置分配，
                  每套都找出蓝红最优切分，再从分差达标的结果中随机返回一套（默认阈值 10%）
                  <br />
                  <span className="text-slate-100">真随机</span>
                  ：位置和蓝红双方完全随机
                </p>
              </div>
              <div>
                <div className="mb-1 font-semibold text-[#e6c678]">
                  英雄抽取
                </div>
                <p className="text-slate-400">
                  分组完成后，按每个人分到的位置，从 OP.GG
                  快照的对应位置英雄池中抽英雄， 每人数量可在 1~3
                  之间调整（默认 2 个）。
                </p>
                <ol className="mt-2 list-inside list-decimal space-y-1 text-slate-400">
                  <li>
                    选择英雄池：本位置全池 / T0~T2（版本强势）/ T0~T3（版本相对主流）/ T4~T5（版本下水道）
                  </li>
                  <li>每次尝试前随机打乱 10 人顺序，避免固定先后手</li>
                  <li>每个人从自己位置剩余可选的英雄中随机取所需数量</li>
                  <li>
                    抽过的英雄全局标记，其他位置不会再抽到（跨位置不重复）
                  </li>
                  <li>
                    同一局所有玩家拿到的英雄都必须不重复，凑不齐时提示换更大的英雄池
                  </li>
                </ol>
                <p className="mt-2 text-slate-400">
                  一个英雄可能同时出现在多个位置池（例如剑魔可上单也可打野），
                  只要被任意位置抽到，它在其他位置池中也会同步失效。
                </p>
              </div>
              <div>
                <div className="mb-1 font-semibold text-[#e6c678]">位置锁定</div>
                <p className="text-slate-400">
                  锁定位置后，系统只从锁定的位置中分配，确保位置不跑偏。
                </p>
              </div>
              <div>
                <div className="mb-1 font-semibold text-[#e6c678]">
                  为什么要打乱？
                </div>
                <p className="text-slate-400">
                  分组先随机分配位置、再均衡队伍，不让“先到先得”影响结果；
                  抽英雄也每次重新打乱顺序，避免共用英雄总被固定的先手位置“抢走”。
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
