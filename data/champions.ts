/* eslint-disable */
// 本文件由 scripts/update-champions.mjs 自动生成，请勿手动编辑。
// 英雄数据来自 OP.GG（16.24 版本快照），可用 npm run update:champions 更新。

export type ChampionPosition = 'top' | 'jungle' | 'mid' | 'adc' | 'support';

export interface ChampionEntry {
  key: string;
  /** 中文名（抓取时使用 OP.GG 中文站） */
  name: string;
  imageUrl: string;
  tier: number;
  rank: number;
  winRate: number;
  pickRate: number;
  banRate: number;
}

export interface ChampionsSnapshot {
  source: string;
  sourceUrl: string;
  queue: string;
  region: string;
  tier: string;
  patch: string;
  updatedAt: string;
  positions: Record<ChampionPosition, ChampionEntry[]>;
}

export const CHAMPIONS_DATA: ChampionsSnapshot = {
  "source": "OP.GG",
  "sourceUrl": "https://op.gg/lol/champions",
  "queue": "ranked",
  "region": "global",
  "tier": "emerald_plus",
  "patch": "16.24",
  "updatedAt": "2026-12-14T07:35:18.798Z",
  "positions": {
    "top": [
      {
        "key": "malphite",
        "name": "熔岩巨兽",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Malphite.png",
        "tier": 1,
        "rank": 1,
        "winRate": 51.423700000000004,
        "pickRate": 6.87801,
        "banRate": 17.969099999999997
      },
      {
        "key": "garen",
        "name": "德玛西亚之力",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Garen.png",
        "tier": 1,
        "rank": 2,
        "winRate": 50.512100000000004,
        "pickRate": 7.3687000000000005,
        "banRate": 5.126060000000001
      },
      {
        "key": "fiora",
        "name": "无双剑姬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Fiora.png",
        "tier": 1,
        "rank": 3,
        "winRate": 51.112,
        "pickRate": 4.60982,
        "banRate": 6.68493
      },
      {
        "key": "zaahen",
        "name": "不落魔锋",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Zaahen.png",
        "tier": 1,
        "rank": 4,
        "winRate": 51.3954,
        "pickRate": 3.8448499999999997,
        "banRate": 1.47146
      },
      {
        "key": "gangplank",
        "name": "海洋之灾",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Gangplank.png",
        "tier": 1,
        "rank": 5,
        "winRate": 50.6406,
        "pickRate": 5.28749,
        "banRate": 9.63936
      },
      {
        "key": "sett",
        "name": "腕豪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Sett.png",
        "tier": 1,
        "rank": 6,
        "winRate": 50.5451,
        "pickRate": 5.36921,
        "banRate": 2.57023
      },
      {
        "key": "camille",
        "name": "青钢影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Camille.png",
        "tier": 1,
        "rank": 7,
        "winRate": 50.584700000000005,
        "pickRate": 4.87,
        "banRate": 1.87627
      },
      {
        "key": "darius",
        "name": "诺克萨斯之手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Darius.png",
        "tier": 1,
        "rank": 8,
        "winRate": 49.7879,
        "pickRate": 6.78026,
        "banRate": 14.2508
      },
      {
        "key": "jax",
        "name": "武器大师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Jax.png",
        "tier": 2,
        "rank": 9,
        "winRate": 49.7477,
        "pickRate": 6.5099599999999995,
        "banRate": 10.3932
      },
      {
        "key": "kayle",
        "name": "正义天使",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Kayle.png",
        "tier": 2,
        "rank": 10,
        "winRate": 51.51989999999999,
        "pickRate": 2.48291,
        "banRate": 1.7761699999999998
      },
      {
        "key": "aatrox",
        "name": "暗裔剑魔",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Aatrox.png",
        "tier": 2,
        "rank": 11,
        "winRate": 49.6796,
        "pickRate": 6.509729999999999,
        "banRate": 6.86551
      },
      {
        "key": "ornn",
        "name": "山隐之焰",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Ornn.png",
        "tier": 2,
        "rank": 12,
        "winRate": 50.8085,
        "pickRate": 3.5219199999999997,
        "banRate": 0.508697
      },
      {
        "key": "drmundo",
        "name": "祖安狂人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/DrMundo.png",
        "tier": 2,
        "rank": 13,
        "winRate": 50.7136,
        "pickRate": 3.5919399999999997,
        "banRate": 2.38076
      },
      {
        "key": "shen",
        "name": "暮光之眼",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Shen.png",
        "tier": 2,
        "rank": 14,
        "winRate": 50.9466,
        "pickRate": 3.17615,
        "banRate": 0.612895
      },
      {
        "key": "renekton",
        "name": "荒漠屠夫",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Renekton.png",
        "tier": 2,
        "rank": 15,
        "winRate": 49.8425,
        "pickRate": 5.84422,
        "banRate": 4.50433
      },
      {
        "key": "sion",
        "name": "亡灵战神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Sion.png",
        "tier": 2,
        "rank": 16,
        "winRate": 50.587,
        "pickRate": 3.61126,
        "banRate": 3.01215
      },
      {
        "key": "teemo",
        "name": "迅捷斥候",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Teemo.png",
        "tier": 2,
        "rank": 17,
        "winRate": 50.5116,
        "pickRate": 3.7771,
        "banRate": 6.798229999999999
      },
      {
        "key": "mordekaiser",
        "name": "铁铠冥魂",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Mordekaiser.png",
        "tier": 2,
        "rank": 18,
        "winRate": 49.9055,
        "pickRate": 5.17337,
        "banRate": 7.7569799999999995
      },
      {
        "key": "singed",
        "name": "炼金术士",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Singed.png",
        "tier": 2,
        "rank": 19,
        "winRate": 51.408100000000005,
        "pickRate": 2.2037500000000003,
        "banRate": 0.671446
      },
      {
        "key": "nasus",
        "name": "沙漠死神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Nasus.png",
        "tier": 2,
        "rank": 20,
        "winRate": 50.7449,
        "pickRate": 3.02884,
        "banRate": 6.13354
      },
      {
        "key": "olaf",
        "name": "狂战士",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Olaf.png",
        "tier": 2,
        "rank": 21,
        "winRate": 50.537600000000005,
        "pickRate": 3.44611,
        "banRate": 4.01648
      },
      {
        "key": "illaoi",
        "name": "海兽祭司",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Illaoi.png",
        "tier": 2,
        "rank": 22,
        "winRate": 51.0923,
        "pickRate": 2.4038,
        "banRate": 5.37334
      },
      {
        "key": "yone",
        "name": "封魔剑魂",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Yone.png",
        "tier": 2,
        "rank": 23,
        "winRate": 48.9441,
        "pickRate": 6.991899999999999,
        "banRate": 13.1164
      },
      {
        "key": "irelia",
        "name": "刀锋舞者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Irelia.png",
        "tier": 3,
        "rank": 24,
        "winRate": 49.7137,
        "pickRate": 4.38669,
        "banRate": 14.4288
      },
      {
        "key": "warwick",
        "name": "祖安怒兽",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Warwick.png",
        "tier": 3,
        "rank": 25,
        "winRate": 51.775499999999994,
        "pickRate": 1.4500300000000002,
        "banRate": 1.43457
      },
      {
        "key": "urgot",
        "name": "无畏战车",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Urgot.png",
        "tier": 3,
        "rank": 26,
        "winRate": 51.0006,
        "pickRate": 2.10724,
        "banRate": 0.724742
      },
      {
        "key": "pantheon",
        "name": "不屈之枪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Pantheon.png",
        "tier": 3,
        "rank": 27,
        "winRate": 50.152300000000004,
        "pickRate": 3.20923,
        "banRate": 3.0999
      },
      {
        "key": "chogath",
        "name": "虚空恐惧",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Chogath.png",
        "tier": 3,
        "rank": 28,
        "winRate": 50.3468,
        "pickRate": 2.67148,
        "banRate": 6.817679999999999
      },
      {
        "key": "kled",
        "name": "暴怒骑士",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Kled.png",
        "tier": 3,
        "rank": 29,
        "winRate": 51.139100000000006,
        "pickRate": 1.7961399999999998,
        "banRate": 0.888655
      },
      {
        "key": "volibear",
        "name": "不灭狂雷",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Volibear.png",
        "tier": 3,
        "rank": 30,
        "winRate": 49.614799999999995,
        "pickRate": 4.16061,
        "banRate": 1.9493500000000001
      },
      {
        "key": "gwen",
        "name": "灵罗娃娃",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Gwen.png",
        "tier": 3,
        "rank": 31,
        "winRate": 50.224999999999994,
        "pickRate": 2.8538,
        "banRate": 3.7620599999999995
      },
      {
        "key": "akali",
        "name": "离群之刺",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Akali.png",
        "tier": 3,
        "rank": 32,
        "winRate": 49.552800000000005,
        "pickRate": 3.1769499999999997,
        "banRate": 19.6383
      },
      {
        "key": "kennen",
        "name": "狂暴之心",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Kennen.png",
        "tier": 3,
        "rank": 33,
        "winRate": 50.346599999999995,
        "pickRate": 2.44347,
        "banRate": 1.94164
      },
      {
        "key": "gragas",
        "name": "酒桶",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Gragas.png",
        "tier": 3,
        "rank": 34,
        "winRate": 50.1657,
        "pickRate": 2.60726,
        "banRate": 0.824478
      },
      {
        "key": "anivia",
        "name": "冰晶凤凰",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Anivia.png",
        "tier": 3,
        "rank": 35,
        "winRate": 52.3602,
        "pickRate": 0.7055210000000001,
        "banRate": 2.16737
      },
      {
        "key": "poppy",
        "name": "圣锤之毅",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Poppy.png",
        "tier": 3,
        "rank": 36,
        "winRate": 51.4761,
        "pickRate": 1.14734,
        "banRate": 3.29565
      },
      {
        "key": "tryndamere",
        "name": "蛮族之王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Tryndamere.png",
        "tier": 4,
        "rank": 37,
        "winRate": 49.8195,
        "pickRate": 2.80265,
        "banRate": 2.59714
      },
      {
        "key": "yorick",
        "name": "牧魂人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Yorick.png",
        "tier": 4,
        "rank": 38,
        "winRate": 49.257,
        "pickRate": 3.1131800000000003,
        "banRate": 5.54516
      },
      {
        "key": "zed",
        "name": "影流之主",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Zed.png",
        "tier": 4,
        "rank": 39,
        "winRate": 50.4197,
        "pickRate": 1.00207,
        "banRate": 24.403
      },
      {
        "key": "riven",
        "name": "放逐之刃",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Riven.png",
        "tier": 4,
        "rank": 40,
        "winRate": 49.21,
        "pickRate": 2.75536,
        "banRate": 1.56007
      },
      {
        "key": "ambessa",
        "name": "铁血狼母",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Ambessa.png",
        "tier": 4,
        "rank": 41,
        "winRate": 48.4052,
        "pickRate": 4.22301,
        "banRate": 4.59484
      },
      {
        "key": "tahmkench",
        "name": "河流之王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/TahmKench.png",
        "tier": 4,
        "rank": 42,
        "winRate": 49.9865,
        "pickRate": 1.68952,
        "banRate": 2.0889
      },
      {
        "key": "jayce",
        "name": "未来守护者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Jayce.png",
        "tier": 4,
        "rank": 43,
        "winRate": 47.7757,
        "pickRate": 5.4577599999999995,
        "banRate": 8.823780000000001
      },
      {
        "key": "gnar",
        "name": "迷失之牙",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Gnar.png",
        "tier": 4,
        "rank": 44,
        "winRate": 48.4496,
        "pickRate": 4.03592,
        "banRate": 1.55336
      },
      {
        "key": "yasuo",
        "name": "疾风剑豪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Yasuo.png",
        "tier": 4,
        "rank": 45,
        "winRate": 48.3641,
        "pickRate": 2.88699,
        "banRate": 26.5994
      },
      {
        "key": "zac",
        "name": "生化魔人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Zac.png",
        "tier": 4,
        "rank": 46,
        "winRate": 51.847699999999996,
        "pickRate": 0.501378,
        "banRate": 0.9720289999999999
      },
      {
        "key": "vayne",
        "name": "暗夜猎手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Vayne.png",
        "tier": 4,
        "rank": 47,
        "winRate": 49.3024,
        "pickRate": 1.7353299999999998,
        "banRate": 4.20948
      },
      {
        "key": "aurora",
        "name": "双界灵兔",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Aurora.png",
        "tier": 4,
        "rank": 48,
        "winRate": 50.9079,
        "pickRate": 0.682334,
        "banRate": 1.32099
      },
      {
        "key": "quinn",
        "name": "德玛西亚之翼",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Quinn.png",
        "tier": 4,
        "rank": 49,
        "winRate": 50.378699999999995,
        "pickRate": 0.900458,
        "banRate": 0.902383
      },
      {
        "key": "ryze",
        "name": "符文法师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Ryze.png",
        "tier": 4,
        "rank": 50,
        "winRate": 50.5251,
        "pickRate": 0.811685,
        "banRate": 0.4206
      },
      {
        "key": "vladimir",
        "name": "猩红收割者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Vladimir.png",
        "tier": 4,
        "rank": 51,
        "winRate": 49.566300000000005,
        "pickRate": 1.28419,
        "banRate": 6.576980000000001
      },
      {
        "key": "ksante",
        "name": "纳祖芒荣耀",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/KSante.png",
        "tier": 4,
        "rank": 52,
        "winRate": 47.5186,
        "pickRate": 4.067629999999999,
        "banRate": 2.75834
      },
      {
        "key": "lissandra",
        "name": "冰霜女巫",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Lissandra.png",
        "tier": 5,
        "rank": 53,
        "winRate": 50.8433,
        "pickRate": 0.50547,
        "banRate": 3.95346
      },
      {
        "key": "heimerdinger",
        "name": "大发明家",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Heimerdinger.png",
        "tier": 5,
        "rank": 54,
        "winRate": 49.3017,
        "pickRate": 1.13131,
        "banRate": 2.07152
      },
      {
        "key": "sylas",
        "name": "解脱者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Sylas.png",
        "tier": 5,
        "rank": 55,
        "winRate": 48.7703,
        "pickRate": 1.0860699999999999,
        "banRate": 16.3901
      },
      {
        "key": "trundle",
        "name": "巨魔之王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Trundle.png",
        "tier": 5,
        "rank": 56,
        "winRate": 48.370999999999995,
        "pickRate": 1.52812,
        "banRate": 0.45064399999999993
      },
      {
        "key": "rumble",
        "name": "机械公敌",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Rumble.png",
        "tier": 5,
        "rank": 57,
        "winRate": 48.198,
        "pickRate": 1.65576,
        "banRate": 0.5743429999999999
      },
      {
        "key": "swain",
        "name": "诺克萨斯统领",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Swain.png",
        "tier": 5,
        "rank": 58,
        "winRate": 49.7063,
        "pickRate": 0.541729,
        "banRate": 1.96379
      },
      {
        "key": "monkeyking",
        "name": "齐天大圣",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/MonkeyKing.png",
        "tier": 5,
        "rank": 59,
        "winRate": 48.9244,
        "pickRate": 0.782018,
        "banRate": 4.86763
      },
      {
        "key": "maokai",
        "name": "扭曲树精",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Maokai.png",
        "tier": 5,
        "rank": 60,
        "winRate": 49.4962,
        "pickRate": 0.541502,
        "banRate": 0.166217
      },
      {
        "key": "malzahar",
        "name": "虚空先知",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Malzahar.png",
        "tier": 5,
        "rank": 61,
        "winRate": 49.2926,
        "pickRate": 0.5061519999999999,
        "banRate": 7.71405
      },
      {
        "key": "udyr",
        "name": "兽灵行者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Udyr.png",
        "tier": 5,
        "rank": 62,
        "winRate": 46.8198,
        "pickRate": 0.534341,
        "banRate": 0.913117
      }
    ],
    "jungle": [
      {
        "key": "sion",
        "name": "亡灵战神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Sion.png",
        "tier": 0,
        "rank": 1,
        "winRate": 55.1098,
        "pickRate": 4.6416699999999995,
        "banRate": 3.01661
      },
      {
        "key": "jarvaniv",
        "name": "德玛西亚皇子",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/JarvanIV.png",
        "tier": 1,
        "rank": 2,
        "winRate": 50.484700000000004,
        "pickRate": 8.25908,
        "banRate": 2.18106
      },
      {
        "key": "lillia",
        "name": "含羞蓓蕾",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Lillia.png",
        "tier": 1,
        "rank": 3,
        "winRate": 51.5871,
        "pickRate": 4.7774,
        "banRate": 6.344320000000001
      },
      {
        "key": "leesin",
        "name": "盲僧",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/LeeSin.png",
        "tier": 1,
        "rank": 4,
        "winRate": 48.8713,
        "pickRate": 13.0906,
        "banRate": 16.6119
      },
      {
        "key": "chogath",
        "name": "虚空恐惧",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Chogath.png",
        "tier": 1,
        "rank": 5,
        "winRate": 51.273,
        "pickRate": 4.42171,
        "banRate": 6.83826
      },
      {
        "key": "viego",
        "name": "破败之王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Viego.png",
        "tier": 1,
        "rank": 6,
        "winRate": 49.7874,
        "pickRate": 8.5775,
        "banRate": 6.569310000000001
      },
      {
        "key": "monkeyking",
        "name": "齐天大圣",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/MonkeyKing.png",
        "tier": 1,
        "rank": 7,
        "winRate": 50.8381,
        "pickRate": 5.34176,
        "banRate": 5.08183
      },
      {
        "key": "graves",
        "name": "法外狂徒",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Graves.png",
        "tier": 2,
        "rank": 8,
        "winRate": 49.3258,
        "pickRate": 7.7709399999999995,
        "banRate": 7.70341
      },
      {
        "key": "nocturne",
        "name": "永恒梦魇",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Nocturne.png",
        "tier": 2,
        "rank": 9,
        "winRate": 50.249,
        "pickRate": 4.965739999999999,
        "banRate": 8.62078
      },
      {
        "key": "zyra",
        "name": "荆棘之兴",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Zyra.png",
        "tier": 2,
        "rank": 10,
        "winRate": 52.1576,
        "pickRate": 2.04368,
        "banRate": 5.42136
      },
      {
        "key": "sylas",
        "name": "解脱者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Sylas.png",
        "tier": 2,
        "rank": 11,
        "winRate": 49.4189,
        "pickRate": 6.1018,
        "banRate": 16.9939
      },
      {
        "key": "shyvana",
        "name": "龙血武姬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Shyvana.png",
        "tier": 2,
        "rank": 12,
        "winRate": 51.0975,
        "pickRate": 3.3439200000000002,
        "banRate": 3.84136
      },
      {
        "key": "talon",
        "name": "刀锋之影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Talon.png",
        "tier": 2,
        "rank": 13,
        "winRate": 49.9263,
        "pickRate": 5.13399,
        "banRate": 8.83528
      },
      {
        "key": "zac",
        "name": "生化魔人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Zac.png",
        "tier": 2,
        "rank": 14,
        "winRate": 51.606300000000005,
        "pickRate": 2.49196,
        "banRate": 1.06788
      },
      {
        "key": "belveth",
        "name": "虚空女皇",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Belveth.png",
        "tier": 2,
        "rank": 15,
        "winRate": 51.16270000000001,
        "pickRate": 3.00088,
        "banRate": 4.8021899999999995
      },
      {
        "key": "naafiri",
        "name": "百裂冥犬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Naafiri.png",
        "tier": 2,
        "rank": 16,
        "winRate": 50.0826,
        "pickRate": 4.37688,
        "banRate": 11.3914
      },
      {
        "key": "hecarim",
        "name": "战争之影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Hecarim.png",
        "tier": 2,
        "rank": 17,
        "winRate": 49.7784,
        "pickRate": 5.09616,
        "banRate": 9.2286
      },
      {
        "key": "kayn",
        "name": "影流之镰",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Kayn.png",
        "tier": 2,
        "rank": 18,
        "winRate": 49.322700000000005,
        "pickRate": 6.08486,
        "banRate": 4.93119
      },
      {
        "key": "khazix",
        "name": "虚空掠夺者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Khazix.png",
        "tier": 2,
        "rank": 19,
        "winRate": 49.4589,
        "pickRate": 5.59232,
        "banRate": 3.43054
      },
      {
        "key": "reksai",
        "name": "虚空遁地兽",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/RekSai.png",
        "tier": 2,
        "rank": 20,
        "winRate": 52.4077,
        "pickRate": 1.46555,
        "banRate": 0.534865
      },
      {
        "key": "ekko",
        "name": "时间刺客",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Ekko.png",
        "tier": 2,
        "rank": 21,
        "winRate": 49.8731,
        "pickRate": 4.31557,
        "banRate": 4.90597
      },
      {
        "key": "kindred",
        "name": "永猎双子",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Kindred.png",
        "tier": 3,
        "rank": 22,
        "winRate": 50.733,
        "pickRate": 2.98846,
        "banRate": 2.00028
      },
      {
        "key": "masteryi",
        "name": "无极剑圣",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/MasterYi.png",
        "tier": 3,
        "rank": 23,
        "winRate": 49.503,
        "pickRate": 4.805630000000001,
        "banRate": 13.8315
      },
      {
        "key": "shaco",
        "name": "恶魔小丑",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Shaco.png",
        "tier": 3,
        "rank": 24,
        "winRate": 49.6499,
        "pickRate": 4.12892,
        "banRate": 17.9181
      },
      {
        "key": "elise",
        "name": "蜘蛛女皇",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Elise.png",
        "tier": 3,
        "rank": 25,
        "winRate": 50.56,
        "pickRate": 2.98439,
        "banRate": 2.08543
      },
      {
        "key": "taliyah",
        "name": "岩雀",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Taliyah.png",
        "tier": 3,
        "rank": 26,
        "winRate": 50.6474,
        "pickRate": 2.72954,
        "banRate": 2.04284
      },
      {
        "key": "zaahen",
        "name": "不落魔锋",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Zaahen.png",
        "tier": 3,
        "rank": 27,
        "winRate": 52.01050000000001,
        "pickRate": 1.42377,
        "banRate": 1.41126
      },
      {
        "key": "fiddlesticks",
        "name": "远古恐惧",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Fiddlesticks.png",
        "tier": 3,
        "rank": 28,
        "winRate": 51.4612,
        "pickRate": 1.8585,
        "banRate": 1.10697
      },
      {
        "key": "briar",
        "name": "狂厄蔷薇",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Briar.png",
        "tier": 3,
        "rank": 29,
        "winRate": 50.017999999999994,
        "pickRate": 3.4499500000000003,
        "banRate": 7.58703
      },
      {
        "key": "vi",
        "name": "皮城执法官",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Vi.png",
        "tier": 3,
        "rank": 30,
        "winRate": 49.1657,
        "pickRate": 5.204219999999999,
        "banRate": 1.95122
      },
      {
        "key": "warwick",
        "name": "祖安怒兽",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Warwick.png",
        "tier": 3,
        "rank": 31,
        "winRate": 50.3944,
        "pickRate": 2.8055299999999996,
        "banRate": 1.47698
      },
      {
        "key": "evelynn",
        "name": "痛苦之拥",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Evelynn.png",
        "tier": 3,
        "rank": 32,
        "winRate": 50.36000000000001,
        "pickRate": 2.85454,
        "banRate": 2.56192
      },
      {
        "key": "nidalee",
        "name": "狂野女猎手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Nidalee.png",
        "tier": 3,
        "rank": 33,
        "winRate": 50.4443,
        "pickRate": 2.5666,
        "banRate": 2.19057
      },
      {
        "key": "rammus",
        "name": "披甲龙龟",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Rammus.png",
        "tier": 3,
        "rank": 34,
        "winRate": 51.7807,
        "pickRate": 1.36968,
        "banRate": 3.16386
      },
      {
        "key": "xinzhao",
        "name": "德邦总管",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/XinZhao.png",
        "tier": 3,
        "rank": 35,
        "winRate": 50.299099999999996,
        "pickRate": 2.68042,
        "banRate": 0.575711
      },
      {
        "key": "diana",
        "name": "皎月女神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Diana.png",
        "tier": 3,
        "rank": 36,
        "winRate": 49.7905,
        "pickRate": 3.1529799999999994,
        "banRate": 3.40204
      },
      {
        "key": "sejuani",
        "name": "北地之怒",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Sejuani.png",
        "tier": 3,
        "rank": 37,
        "winRate": 50.6054,
        "pickRate": 2.08896,
        "banRate": 0.27625700000000003
      },
      {
        "key": "ivern",
        "name": "翠神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Ivern.png",
        "tier": 3,
        "rank": 38,
        "winRate": 51.4089,
        "pickRate": 1.39057,
        "banRate": 0.413323
      },
      {
        "key": "amumu",
        "name": "殇之木乃伊",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Amumu.png",
        "tier": 3,
        "rank": 39,
        "winRate": 50.7003,
        "pickRate": 1.85432,
        "banRate": 0.8792319999999999
      },
      {
        "key": "udyr",
        "name": "兽灵行者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Udyr.png",
        "tier": 4,
        "rank": 40,
        "winRate": 50.4943,
        "pickRate": 1.74739,
        "banRate": 0.96699
      },
      {
        "key": "nunu",
        "name": "雪原双子",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Nunu.png",
        "tier": 4,
        "rank": 41,
        "winRate": 50.1675,
        "pickRate": 2.02211,
        "banRate": 0.569089
      },
      {
        "key": "aatrox",
        "name": "暗裔剑魔",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Aatrox.png",
        "tier": 4,
        "rank": 42,
        "winRate": 51.3045,
        "pickRate": 1.056,
        "banRate": 6.6500900000000005
      },
      {
        "key": "rengar",
        "name": "傲之追猎者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Rengar.png",
        "tier": 4,
        "rank": 43,
        "winRate": 48.1491,
        "pickRate": 4.3436900000000005,
        "banRate": 8.600380000000001
      },
      {
        "key": "darius",
        "name": "诺克萨斯之手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Darius.png",
        "tier": 4,
        "rank": 44,
        "winRate": 51.29,
        "pickRate": 0.8709279999999999,
        "banRate": 13.7628
      },
      {
        "key": "qiyana",
        "name": "元素女皇",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Qiyana.png",
        "tier": 4,
        "rank": 45,
        "winRate": 47.446,
        "pickRate": 4.64438,
        "banRate": 10.9152
      },
      {
        "key": "skarner",
        "name": "上古领主",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Skarner.png",
        "tier": 4,
        "rank": 46,
        "winRate": 50.488699999999994,
        "pickRate": 1.08603,
        "banRate": 0.26951200000000003
      },
      {
        "key": "gragas",
        "name": "酒桶",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Gragas.png",
        "tier": 4,
        "rank": 47,
        "winRate": 50.9699,
        "pickRate": 0.8440529999999999,
        "banRate": 0.780073
      },
      {
        "key": "volibear",
        "name": "不灭狂雷",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Volibear.png",
        "tier": 4,
        "rank": 48,
        "winRate": 50.3597,
        "pickRate": 1.0359,
        "banRate": 1.8818899999999998
      },
      {
        "key": "gwen",
        "name": "灵罗娃娃",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Gwen.png",
        "tier": 4,
        "rank": 49,
        "winRate": 50.2839,
        "pickRate": 1.05385,
        "banRate": 3.68527
      },
      {
        "key": "drmundo",
        "name": "祖安狂人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/DrMundo.png",
        "tier": 4,
        "rank": 50,
        "winRate": 50.6248,
        "pickRate": 0.903561,
        "banRate": 2.25577
      },
      {
        "key": "trundle",
        "name": "巨魔之王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Trundle.png",
        "tier": 4,
        "rank": 51,
        "winRate": 51.337900000000005,
        "pickRate": 0.590781,
        "banRate": 0.425357
      },
      {
        "key": "quinn",
        "name": "德玛西亚之翼",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Quinn.png",
        "tier": 5,
        "rank": 52,
        "winRate": 49.6109,
        "pickRate": 0.827116,
        "banRate": 0.893513
      },
      {
        "key": "zed",
        "name": "影流之主",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Zed.png",
        "tier": 5,
        "rank": 53,
        "winRate": 46.4324,
        "pickRate": 2.51308,
        "banRate": 25.053399999999996
      },
      {
        "key": "jayce",
        "name": "未来守护者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Jayce.png",
        "tier": 5,
        "rank": 54,
        "winRate": 45.6477,
        "pickRate": 4.32618,
        "banRate": 8.81598
      },
      {
        "key": "karthus",
        "name": "死亡颂唱者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Karthus.png",
        "tier": 5,
        "rank": 55,
        "winRate": 48.0438,
        "pickRate": 1.3824400000000001,
        "banRate": 0.9989659999999999
      },
      {
        "key": "jax",
        "name": "武器大师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Jax.png",
        "tier": 5,
        "rank": 56,
        "winRate": 49.0634,
        "pickRate": 0.747509,
        "banRate": 10.0251
      },
      {
        "key": "fizz",
        "name": "潮汐海灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Fizz.png",
        "tier": 5,
        "rank": 57,
        "winRate": 49.2234,
        "pickRate": 0.66158,
        "banRate": 6.354909999999999
      },
      {
        "key": "pantheon",
        "name": "不屈之枪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Pantheon.png",
        "tier": 5,
        "rank": 58,
        "winRate": 47.8044,
        "pickRate": 0.838295,
        "banRate": 2.90764
      },
      {
        "key": "teemo",
        "name": "迅捷斥候",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Teemo.png",
        "tier": 5,
        "rank": 59,
        "winRate": 48.5003,
        "pickRate": 0.553405,
        "banRate": 6.250799999999999
      },
      {
        "key": "ambessa",
        "name": "铁血狼母",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Ambessa.png",
        "tier": 5,
        "rank": 60,
        "winRate": 47.766999999999996,
        "pickRate": 0.755978,
        "banRate": 4.363969999999999
      },
      {
        "key": "malphite",
        "name": "熔岩巨兽",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Malphite.png",
        "tier": 5,
        "rank": 61,
        "winRate": 46.8018,
        "pickRate": 0.713183,
        "banRate": 17.008799999999997
      },
      {
        "key": "locke",
        "name": "灰烬驱魔人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Locke.png",
        "tier": 5,
        "rank": 62,
        "winRate": 46.3117,
        "pickRate": 0.693422,
        "banRate": 19.6417
      }
    ],
    "mid": [
      {
        "key": "ahri",
        "name": "九尾妖狐",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Ahri.png",
        "tier": 1,
        "rank": 1,
        "winRate": 51.2175,
        "pickRate": 10.5792,
        "banRate": 4.14456
      },
      {
        "key": "ekko",
        "name": "时间刺客",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Ekko.png",
        "tier": 1,
        "rank": 2,
        "winRate": 51.906200000000005,
        "pickRate": 5.18445,
        "banRate": 4.90825
      },
      {
        "key": "katarina",
        "name": "不祥之刃",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Katarina.png",
        "tier": 1,
        "rank": 3,
        "winRate": 50.986399999999996,
        "pickRate": 6.1691,
        "banRate": 12.7659
      },
      {
        "key": "annie",
        "name": "黑暗之女",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Annie.png",
        "tier": 1,
        "rank": 4,
        "winRate": 53.12440000000001,
        "pickRate": 2.80779,
        "banRate": 0.965035
      },
      {
        "key": "twistedfate",
        "name": "卡牌大师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/TwistedFate.png",
        "tier": 1,
        "rank": 5,
        "winRate": 51.066199999999995,
        "pickRate": 6.3148,
        "banRate": 2.9521599999999997
      },
      {
        "key": "fizz",
        "name": "潮汐海灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Fizz.png",
        "tier": 1,
        "rank": 6,
        "winRate": 51.6073,
        "pickRate": 4.87254,
        "banRate": 6.94786
      },
      {
        "key": "yasuo",
        "name": "疾风剑豪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Yasuo.png",
        "tier": 1,
        "rank": 7,
        "winRate": 49.7117,
        "pickRate": 7.69982,
        "banRate": 26.7938
      },
      {
        "key": "yone",
        "name": "封魔剑魂",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Yone.png",
        "tier": 1,
        "rank": 8,
        "winRate": 49.904700000000005,
        "pickRate": 7.0976300000000005,
        "banRate": 13.119700000000002
      },
      {
        "key": "vladimir",
        "name": "猩红收割者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Vladimir.png",
        "tier": 1,
        "rank": 9,
        "winRate": 51.407000000000004,
        "pickRate": 4.17253,
        "banRate": 6.6997100000000005
      },
      {
        "key": "lissandra",
        "name": "冰霜女巫",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Lissandra.png",
        "tier": 2,
        "rank": 10,
        "winRate": 50.77120000000001,
        "pickRate": 5.15786,
        "banRate": 4.41142
      },
      {
        "key": "galio",
        "name": "正义巨像",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Galio.png",
        "tier": 2,
        "rank": 11,
        "winRate": 50.931400000000004,
        "pickRate": 4.77878,
        "banRate": 2.79769
      },
      {
        "key": "viktor",
        "name": "奥术先驱",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Viktor.png",
        "tier": 2,
        "rank": 12,
        "winRate": 49.567899999999995,
        "pickRate": 7.4191199999999995,
        "banRate": 7.839799999999999
      },
      {
        "key": "akali",
        "name": "离群之刺",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Akali.png",
        "tier": 2,
        "rank": 13,
        "winRate": 49.4415,
        "pickRate": 6.880369999999999,
        "banRate": 19.7458
      },
      {
        "key": "zed",
        "name": "影流之主",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Zed.png",
        "tier": 2,
        "rank": 14,
        "winRate": 48.9807,
        "pickRate": 7.58905,
        "banRate": 25.4143
      },
      {
        "key": "hwei",
        "name": "异画师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Hwei.png",
        "tier": 2,
        "rank": 15,
        "winRate": 51.195100000000004,
        "pickRate": 3.80461,
        "banRate": 2.45539
      },
      {
        "key": "xerath",
        "name": "远古巫灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Xerath.png",
        "tier": 2,
        "rank": 16,
        "winRate": 51.0696,
        "pickRate": 3.79785,
        "banRate": 7.158589999999999
      },
      {
        "key": "lux",
        "name": "光辉女郎",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Lux.png",
        "tier": 2,
        "rank": 17,
        "winRate": 51.0957,
        "pickRate": 3.71784,
        "banRate": 3.82817
      },
      {
        "key": "vex",
        "name": "愁云使者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Vex.png",
        "tier": 2,
        "rank": 18,
        "winRate": 52.0343,
        "pickRate": 2.6283999999999996,
        "banRate": 3.83045
      },
      {
        "key": "leblanc",
        "name": "诡术妖姬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Leblanc.png",
        "tier": 3,
        "rank": 19,
        "winRate": 49.9771,
        "pickRate": 4.43599,
        "banRate": 17.6068
      },
      {
        "key": "malzahar",
        "name": "虚空先知",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Malzahar.png",
        "tier": 3,
        "rank": 20,
        "winRate": 49.7169,
        "pickRate": 4.5773,
        "banRate": 8.40821
      },
      {
        "key": "diana",
        "name": "皎月女神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Diana.png",
        "tier": 3,
        "rank": 21,
        "winRate": 50.46079999999999,
        "pickRate": 3.43613,
        "banRate": 3.39717
      },
      {
        "key": "syndra",
        "name": "暗黑元首",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Syndra.png",
        "tier": 3,
        "rank": 22,
        "winRate": 48.7134,
        "pickRate": 6.608459999999999,
        "banRate": 6.42095
      },
      {
        "key": "sylas",
        "name": "解脱者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Sylas.png",
        "tier": 3,
        "rank": 23,
        "winRate": 48.354200000000006,
        "pickRate": 6.47696,
        "banRate": 17.0049
      },
      {
        "key": "aurelionsol",
        "name": "铸星龙王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/AurelionSol.png",
        "tier": 3,
        "rank": 24,
        "winRate": 51.848000000000006,
        "pickRate": 1.7135,
        "banRate": 0.595258
      },
      {
        "key": "kassadin",
        "name": "虚空行者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Kassadin.png",
        "tier": 3,
        "rank": 25,
        "winRate": 50.122,
        "pickRate": 3.32468,
        "banRate": 3.0974600000000003
      },
      {
        "key": "veigar",
        "name": "邪恶小法师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Veigar.png",
        "tier": 3,
        "rank": 26,
        "winRate": 50.3181,
        "pickRate": 3.04635,
        "banRate": 0.922427
      },
      {
        "key": "zoe",
        "name": "暮光星灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Zoe.png",
        "tier": 3,
        "rank": 27,
        "winRate": 50.19050000000001,
        "pickRate": 3.1358200000000003,
        "banRate": 4.07199
      },
      {
        "key": "aurora",
        "name": "双界灵兔",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Aurora.png",
        "tier": 3,
        "rank": 28,
        "winRate": 50.6595,
        "pickRate": 2.63989,
        "banRate": 1.41856
      },
      {
        "key": "locke",
        "name": "灰烬驱魔人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Locke.png",
        "tier": 4,
        "rank": 29,
        "winRate": 48.6412,
        "pickRate": 4.54462,
        "banRate": 21.2197
      },
      {
        "key": "akshan",
        "name": "影哨",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Akshan.png",
        "tier": 4,
        "rank": 30,
        "winRate": 48.9076,
        "pickRate": 4.03832,
        "banRate": 4.65402
      },
      {
        "key": "velkoz",
        "name": "虚空之眼",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Velkoz.png",
        "tier": 4,
        "rank": 31,
        "winRate": 51.700500000000005,
        "pickRate": 1.21599,
        "banRate": 2.48882
      },
      {
        "key": "gwen",
        "name": "灵罗娃娃",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Gwen.png",
        "tier": 4,
        "rank": 32,
        "winRate": 53.530100000000004,
        "pickRate": 0.515538,
        "banRate": 3.4182900000000003
      },
      {
        "key": "taliyah",
        "name": "岩雀",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Taliyah.png",
        "tier": 4,
        "rank": 33,
        "winRate": 49.8771,
        "pickRate": 2.3383399999999996,
        "banRate": 2.02912
      },
      {
        "key": "talon",
        "name": "刀锋之影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Talon.png",
        "tier": 4,
        "rank": 34,
        "winRate": 50.2589,
        "pickRate": 1.7409999999999999,
        "banRate": 8.6424
      },
      {
        "key": "anivia",
        "name": "冰晶凤凰",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Anivia.png",
        "tier": 4,
        "rank": 35,
        "winRate": 49.9702,
        "pickRate": 2.08255,
        "banRate": 2.28438
      },
      {
        "key": "ryze",
        "name": "符文法师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Ryze.png",
        "tier": 4,
        "rank": 36,
        "winRate": 49.0676,
        "pickRate": 2.82796,
        "banRate": 0.44060999999999995
      },
      {
        "key": "irelia",
        "name": "刀锋舞者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Irelia.png",
        "tier": 4,
        "rank": 37,
        "winRate": 48.8104,
        "pickRate": 2.68542,
        "banRate": 14.368900000000002
      },
      {
        "key": "orianna",
        "name": "发条魔灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Orianna.png",
        "tier": 4,
        "rank": 38,
        "winRate": 47.8272,
        "pickRate": 4.35903,
        "banRate": 0.723985
      },
      {
        "key": "qiyana",
        "name": "元素女皇",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Qiyana.png",
        "tier": 4,
        "rank": 39,
        "winRate": 49.5118,
        "pickRate": 1.8580800000000002,
        "banRate": 10.809000000000001
      },
      {
        "key": "naafiri",
        "name": "百裂冥犬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Naafiri.png",
        "tier": 4,
        "rank": 40,
        "winRate": 51.129400000000004,
        "pickRate": 0.8630610000000001,
        "banRate": 11.127099999999999
      },
      {
        "key": "pantheon",
        "name": "不屈之枪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Pantheon.png",
        "tier": 4,
        "rank": 41,
        "winRate": 50.950700000000005,
        "pickRate": 0.8711740000000001,
        "banRate": 2.92103
      },
      {
        "key": "riven",
        "name": "放逐之刃",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Riven.png",
        "tier": 5,
        "rank": 42,
        "winRate": 51.4919,
        "pickRate": 0.645802,
        "banRate": 1.50277
      },
      {
        "key": "kayle",
        "name": "正义天使",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Kayle.png",
        "tier": 5,
        "rank": 43,
        "winRate": 51.730399999999996,
        "pickRate": 0.5567810000000001,
        "banRate": 1.65106
      },
      {
        "key": "mel",
        "name": "流光镜影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Mel.png",
        "tier": 5,
        "rank": 44,
        "winRate": 48.6932,
        "pickRate": 1.86687,
        "banRate": 4.37148
      },
      {
        "key": "swain",
        "name": "诺克萨斯统领",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Swain.png",
        "tier": 5,
        "rank": 45,
        "winRate": 51.0305,
        "pickRate": 0.661579,
        "banRate": 1.99061
      },
      {
        "key": "gragas",
        "name": "酒桶",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Gragas.png",
        "tier": 5,
        "rank": 46,
        "winRate": 51.7109,
        "pickRate": 0.50055,
        "banRate": 0.775689
      },
      {
        "key": "azir",
        "name": "沙漠皇帝",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Azir.png",
        "tier": 5,
        "rank": 47,
        "winRate": 47.860200000000006,
        "pickRate": 2.30927,
        "banRate": 0.39285
      },
      {
        "key": "ziggs",
        "name": "爆破鬼才",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Ziggs.png",
        "tier": 5,
        "rank": 48,
        "winRate": 50.173500000000004,
        "pickRate": 0.682087,
        "banRate": 0.8312339999999999
      },
      {
        "key": "cassiopeia",
        "name": "魔蛇之拥",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Cassiopeia.png",
        "tier": 5,
        "rank": 49,
        "winRate": 48.634899999999995,
        "pickRate": 1.19278,
        "banRate": 1.24068
      },
      {
        "key": "malphite",
        "name": "熔岩巨兽",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Malphite.png",
        "tier": 5,
        "rank": 50,
        "winRate": 49.4131,
        "pickRate": 0.691215,
        "banRate": 17.176099999999998
      },
      {
        "key": "ezreal",
        "name": "探险家",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Ezreal.png",
        "tier": 5,
        "rank": 51,
        "winRate": 43.905699999999996,
        "pickRate": 5.44723,
        "banRate": 13.4916
      },
      {
        "key": "sion",
        "name": "亡灵战神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Sion.png",
        "tier": 5,
        "rank": 52,
        "winRate": 49.0154,
        "pickRate": 0.738205,
        "banRate": 2.91848
      },
      {
        "key": "brand",
        "name": "复仇焰魂",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Brand.png",
        "tier": 5,
        "rank": 53,
        "winRate": 49.4003,
        "pickRate": 0.554302,
        "banRate": 2.11319
      }
    ],
    "adc": [
      {
        "key": "jhin",
        "name": "戏命师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Jhin.png",
        "tier": 1,
        "rank": 1,
        "winRate": 50.268299999999996,
        "pickRate": 19.817,
        "banRate": 4.18893
      },
      {
        "key": "smolder",
        "name": "炽炎雏龙",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Smolder.png",
        "tier": 1,
        "rank": 2,
        "winRate": 51.5266,
        "pickRate": 6.89331,
        "banRate": 2.3594299999999997
      },
      {
        "key": "jinx",
        "name": "暴走萝莉",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Jinx.png",
        "tier": 1,
        "rank": 3,
        "winRate": 50.8923,
        "pickRate": 9.78022,
        "banRate": 2.9748900000000003
      },
      {
        "key": "kogmaw",
        "name": "深渊巨口",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/KogMaw.png",
        "tier": 1,
        "rank": 4,
        "winRate": 52.9786,
        "pickRate": 2.35093,
        "banRate": 0.786061
      },
      {
        "key": "twitch",
        "name": "瘟疫之源",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Twitch.png",
        "tier": 2,
        "rank": 5,
        "winRate": 51.0775,
        "pickRate": 5.64459,
        "banRate": 8.248289999999999
      },
      {
        "key": "corki",
        "name": "英勇投弹手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Corki.png",
        "tier": 2,
        "rank": 6,
        "winRate": 50.6174,
        "pickRate": 7.51912,
        "banRate": 2.4024
      },
      {
        "key": "velkoz",
        "name": "虚空之眼",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Velkoz.png",
        "tier": 2,
        "rank": 7,
        "winRate": 53.71789999999999,
        "pickRate": 1.0370300000000001,
        "banRate": 2.46743
      },
      {
        "key": "xayah",
        "name": "逆羽",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Xayah.png",
        "tier": 2,
        "rank": 8,
        "winRate": 50.619,
        "pickRate": 7.30174,
        "banRate": 4.22721
      },
      {
        "key": "zeri",
        "name": "祖安花火",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Zeri.png",
        "tier": 2,
        "rank": 9,
        "winRate": 51.0351,
        "pickRate": 5.53579,
        "banRate": 1.5464
      },
      {
        "key": "swain",
        "name": "诺克萨斯统领",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Swain.png",
        "tier": 2,
        "rank": 10,
        "winRate": 53.5035,
        "pickRate": 1.04953,
        "banRate": 2.04501
      },
      {
        "key": "sivir",
        "name": "战争女神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Sivir.png",
        "tier": 2,
        "rank": 11,
        "winRate": 51.1498,
        "pickRate": 4.58111,
        "banRate": 1.90811
      },
      {
        "key": "hwei",
        "name": "异画师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Hwei.png",
        "tier": 2,
        "rank": 12,
        "winRate": 53.4071,
        "pickRate": 1.0693899999999998,
        "banRate": 2.37325
      },
      {
        "key": "missfortune",
        "name": "赏金猎人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/MissFortune.png",
        "tier": 2,
        "rank": 13,
        "winRate": 50.407199999999996,
        "pickRate": 6.65919,
        "banRate": 1.21306
      },
      {
        "key": "yunara",
        "name": "不破之誓",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Yunara.png",
        "tier": 2,
        "rank": 14,
        "winRate": 49.6616,
        "pickRate": 10.1253,
        "banRate": 5.11149
      },
      {
        "key": "kaisa",
        "name": "虚空之女",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Kaisa.png",
        "tier": 2,
        "rank": 15,
        "winRate": 48.6229,
        "pickRate": 17.564799999999998,
        "banRate": 4.38558
      },
      {
        "key": "yasuo",
        "name": "疾风剑豪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Yasuo.png",
        "tier": 2,
        "rank": 16,
        "winRate": 51.5517,
        "pickRate": 2.13957,
        "banRate": 26.468999999999998
      },
      {
        "key": "vayne",
        "name": "暗夜猎手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Vayne.png",
        "tier": 3,
        "rank": 17,
        "winRate": 50.0483,
        "pickRate": 5.43,
        "banRate": 4.26571
      },
      {
        "key": "karthus",
        "name": "死亡颂唱者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Karthus.png",
        "tier": 3,
        "rank": 18,
        "winRate": 53.352999999999994,
        "pickRate": 0.642328,
        "banRate": 0.888474
      },
      {
        "key": "draven",
        "name": "荣耀行刑官",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Draven.png",
        "tier": 3,
        "rank": 19,
        "winRate": 50.2849,
        "pickRate": 3.9166800000000004,
        "banRate": 14.838999999999999
      },
      {
        "key": "ashe",
        "name": "寒冰射手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Ashe.png",
        "tier": 3,
        "rank": 20,
        "winRate": 49.7957,
        "pickRate": 5.59761,
        "banRate": 1.5086499999999998
      },
      {
        "key": "tristana",
        "name": "麦林炮手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Tristana.png",
        "tier": 3,
        "rank": 21,
        "winRate": 49.958999999999996,
        "pickRate": 5.0354,
        "banRate": 3.05961
      },
      {
        "key": "mel",
        "name": "流光镜影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Mel.png",
        "tier": 3,
        "rank": 22,
        "winRate": 52.283500000000004,
        "pickRate": 1.15577,
        "banRate": 4.28045
      },
      {
        "key": "lucian",
        "name": "圣枪游侠",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Lucian.png",
        "tier": 3,
        "rank": 23,
        "winRate": 49.0306,
        "pickRate": 8.196050000000001,
        "banRate": 2.17578
      },
      {
        "key": "aphelios",
        "name": "残月之肃",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Aphelios.png",
        "tier": 3,
        "rank": 24,
        "winRate": 49.5234,
        "pickRate": 5.86521,
        "banRate": 2.6825200000000002
      },
      {
        "key": "caitlyn",
        "name": "皮城女警",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Caitlyn.png",
        "tier": 3,
        "rank": 25,
        "winRate": 48.143,
        "pickRate": 11.2464,
        "banRate": 18.8307
      },
      {
        "key": "samira",
        "name": "沙漠玫瑰",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Samira.png",
        "tier": 3,
        "rank": 26,
        "winRate": 50.1857,
        "pickRate": 3.60579,
        "banRate": 5.02987
      },
      {
        "key": "viktor",
        "name": "奥术先驱",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Viktor.png",
        "tier": 3,
        "rank": 27,
        "winRate": 51.6884,
        "pickRate": 1.24917,
        "banRate": 7.7156
      },
      {
        "key": "lux",
        "name": "光辉女郎",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Lux.png",
        "tier": 3,
        "rank": 28,
        "winRate": 52.5062,
        "pickRate": 0.768093,
        "banRate": 3.5931499999999996
      },
      {
        "key": "ezreal",
        "name": "探险家",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Ezreal.png",
        "tier": 3,
        "rank": 29,
        "winRate": 47.2111,
        "pickRate": 16.3535,
        "banRate": 13.5104
      },
      {
        "key": "aurelionsol",
        "name": "铸星龙王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/AurelionSol.png",
        "tier": 3,
        "rank": 30,
        "winRate": 52.6974,
        "pickRate": 0.705378,
        "banRate": 0.56701
      },
      {
        "key": "nilah",
        "name": "不羁之悦",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Nilah.png",
        "tier": 4,
        "rank": 31,
        "winRate": 51.742399999999996,
        "pickRate": 1.15923,
        "banRate": 1.72528
      },
      {
        "key": "veigar",
        "name": "邪恶小法师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Veigar.png",
        "tier": 4,
        "rank": 32,
        "winRate": 51.9452,
        "pickRate": 0.9121600000000001,
        "banRate": 0.8678089999999999
      },
      {
        "key": "ziggs",
        "name": "爆破鬼才",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Ziggs.png",
        "tier": 4,
        "rank": 33,
        "winRate": 50.47089999999999,
        "pickRate": 2.25127,
        "banRate": 0.901106
      },
      {
        "key": "varus",
        "name": "惩戒之箭",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Varus.png",
        "tier": 4,
        "rank": 34,
        "winRate": 49.7269,
        "pickRate": 3.3504600000000004,
        "banRate": 0.678248
      },
      {
        "key": "kalista",
        "name": "复仇之矛",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Kalista.png",
        "tier": 4,
        "rank": 35,
        "winRate": 49.4693,
        "pickRate": 3.73222,
        "banRate": 2.5636699999999997
      },
      {
        "key": "katarina",
        "name": "不祥之刃",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Katarina.png",
        "tier": 4,
        "rank": 36,
        "winRate": 51.17080000000001,
        "pickRate": 0.910263,
        "banRate": 12.1013
      },
      {
        "key": "taliyah",
        "name": "岩雀",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Taliyah.png",
        "tier": 4,
        "rank": 37,
        "winRate": 51.6973,
        "pickRate": 0.545689,
        "banRate": 1.87073
      },
      {
        "key": "xerath",
        "name": "远古巫灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Xerath.png",
        "tier": 4,
        "rank": 38,
        "winRate": 51.225,
        "pickRate": 0.646792,
        "banRate": 6.77937
      },
      {
        "key": "syndra",
        "name": "暗黑元首",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Syndra.png",
        "tier": 5,
        "rank": 39,
        "winRate": 49.6906,
        "pickRate": 0.68518,
        "banRate": 6.11161
      },
      {
        "key": "kennen",
        "name": "狂暴之心",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Kennen.png",
        "tier": 5,
        "rank": 40,
        "winRate": 47.896699999999996,
        "pickRate": 0.652595,
        "banRate": 1.26214
      }
    ],
    "support": [
      {
        "key": "thresh",
        "name": "魂锁典狱长",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Thresh.png",
        "tier": 1,
        "rank": 1,
        "winRate": 51.05460000000001,
        "pickRate": 13.0335,
        "banRate": 11.254999999999999
      },
      {
        "key": "nami",
        "name": "唤潮鲛姬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Nami.png",
        "tier": 1,
        "rank": 2,
        "winRate": 50.846599999999995,
        "pickRate": 12.4216,
        "banRate": 1.44038
      },
      {
        "key": "blitzcrank",
        "name": "蒸汽机器人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Blitzcrank.png",
        "tier": 1,
        "rank": 3,
        "winRate": 51.3608,
        "pickRate": 8.09215,
        "banRate": 17.3135
      },
      {
        "key": "senna",
        "name": "涤魂圣枪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Senna.png",
        "tier": 1,
        "rank": 4,
        "winRate": 51.6932,
        "pickRate": 5.8332299999999995,
        "banRate": 1.35712
      },
      {
        "key": "leona",
        "name": "曙光女神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Leona.png",
        "tier": 1,
        "rank": 5,
        "winRate": 50.987700000000004,
        "pickRate": 7.538799999999999,
        "banRate": 9.97689
      },
      {
        "key": "alistar",
        "name": "牛头酋长",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Alistar.png",
        "tier": 1,
        "rank": 6,
        "winRate": 51.17660000000001,
        "pickRate": 6.973590000000001,
        "banRate": 3.1467
      },
      {
        "key": "braum",
        "name": "弗雷尔卓德之心",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Braum.png",
        "tier": 1,
        "rank": 7,
        "winRate": 51.578199999999995,
        "pickRate": 4.98558,
        "banRate": 6.18528
      },
      {
        "key": "lulu",
        "name": "仙灵女巫",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Lulu.png",
        "tier": 1,
        "rank": 8,
        "winRate": 49.8347,
        "pickRate": 12.0828,
        "banRate": 16.3401
      },
      {
        "key": "rell",
        "name": "镕铁少女",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Rell.png",
        "tier": 2,
        "rank": 9,
        "winRate": 51.7161,
        "pickRate": 3.9632300000000003,
        "banRate": 1.38106
      },
      {
        "key": "soraka",
        "name": "众星之子",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Soraka.png",
        "tier": 2,
        "rank": 10,
        "winRate": 51.1748,
        "pickRate": 4.69642,
        "banRate": 2.19536
      },
      {
        "key": "janna",
        "name": "风暴之怒",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Janna.png",
        "tier": 2,
        "rank": 11,
        "winRate": 51.2231,
        "pickRate": 4.56701,
        "banRate": 1.0754
      },
      {
        "key": "nautilus",
        "name": "深海泰坦",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Nautilus.png",
        "tier": 2,
        "rank": 12,
        "winRate": 49.3684,
        "pickRate": 10.6512,
        "banRate": 17.129
      },
      {
        "key": "sona",
        "name": "琴瑟仙女",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Sona.png",
        "tier": 2,
        "rank": 13,
        "winRate": 51.4338,
        "pickRate": 3.4979799999999996,
        "banRate": 0.319712
      },
      {
        "key": "zilean",
        "name": "时光守护者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Zilean.png",
        "tier": 2,
        "rank": 14,
        "winRate": 51.593599999999995,
        "pickRate": 3.14011,
        "banRate": 1.94157
      },
      {
        "key": "seraphine",
        "name": "星籁歌姬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Seraphine.png",
        "tier": 2,
        "rank": 15,
        "winRate": 50.1718,
        "pickRate": 6.311260000000001,
        "banRate": 4.16098
      },
      {
        "key": "milio",
        "name": "明烛",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Milio.png",
        "tier": 2,
        "rank": 16,
        "winRate": 50.083800000000004,
        "pickRate": 5.78918,
        "banRate": 3.91574
      },
      {
        "key": "pyke",
        "name": "血港鬼影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Pyke.png",
        "tier": 2,
        "rank": 17,
        "winRate": 49.810900000000004,
        "pickRate": 5.703600000000001,
        "banRate": 25.294100000000004
      },
      {
        "key": "taric",
        "name": "瓦洛兰之盾",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Taric.png",
        "tier": 2,
        "rank": 18,
        "winRate": 52.75840000000001,
        "pickRate": 1.21213,
        "banRate": 0.209311
      },
      {
        "key": "rakan",
        "name": "幻翎",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Rakan.png",
        "tier": 2,
        "rank": 19,
        "winRate": 50.491200000000006,
        "pickRate": 4.286510000000001,
        "banRate": 0.420679
      },
      {
        "key": "velkoz",
        "name": "虚空之眼",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Velkoz.png",
        "tier": 2,
        "rank": 20,
        "winRate": 50.827999999999996,
        "pickRate": 3.3557900000000003,
        "banRate": 2.5758
      },
      {
        "key": "galio",
        "name": "正义巨像",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Galio.png",
        "tier": 3,
        "rank": 21,
        "winRate": 51.702000000000005,
        "pickRate": 1.6326500000000002,
        "banRate": 2.73954
      },
      {
        "key": "bard",
        "name": "星界游神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Bard.png",
        "tier": 3,
        "rank": 22,
        "winRate": 49.8454,
        "pickRate": 4.501390000000001,
        "banRate": 1.65969
      },
      {
        "key": "karma",
        "name": "天启者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Karma.png",
        "tier": 3,
        "rank": 23,
        "winRate": 48.6702,
        "pickRate": 7.86939,
        "banRate": 3.6134600000000003
      },
      {
        "key": "poppy",
        "name": "圣锤之毅",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Poppy.png",
        "tier": 3,
        "rank": 24,
        "winRate": 51.296200000000006,
        "pickRate": 1.77392,
        "banRate": 3.31423
      },
      {
        "key": "morgana",
        "name": "堕落天使",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Morgana.png",
        "tier": 3,
        "rank": 25,
        "winRate": 49.6629,
        "pickRate": 3.85961,
        "banRate": 17.0227
      },
      {
        "key": "zyra",
        "name": "荆棘之兴",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Zyra.png",
        "tier": 3,
        "rank": 26,
        "winRate": 50.3357,
        "pickRate": 2.58311,
        "banRate": 5.43194
      },
      {
        "key": "maokai",
        "name": "扭曲树精",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Maokai.png",
        "tier": 3,
        "rank": 27,
        "winRate": 50.9524,
        "pickRate": 1.7673,
        "banRate": 0.184804
      },
      {
        "key": "lux",
        "name": "光辉女郎",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Lux.png",
        "tier": 3,
        "rank": 28,
        "winRate": 48.5184,
        "pickRate": 5.78804,
        "banRate": 3.83802
      },
      {
        "key": "elise",
        "name": "蜘蛛女皇",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Elise.png",
        "tier": 3,
        "rank": 29,
        "winRate": 51.881,
        "pickRate": 0.8129580000000001,
        "banRate": 1.9892900000000002
      },
      {
        "key": "renata",
        "name": "炼金男爵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Renata.png",
        "tier": 4,
        "rank": 30,
        "winRate": 50.247600000000006,
        "pickRate": 1.82071,
        "banRate": 0.40536900000000003
      },
      {
        "key": "neeko",
        "name": "万花通灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Neeko.png",
        "tier": 4,
        "rank": 31,
        "winRate": 49.899,
        "pickRate": 2.14582,
        "banRate": 1.00234
      },
      {
        "key": "tahmkench",
        "name": "河流之王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/TahmKench.png",
        "tier": 4,
        "rank": 32,
        "winRate": 49.8461,
        "pickRate": 2.07599,
        "banRate": 2.10358
      },
      {
        "key": "yuumi",
        "name": "魔法猫咪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Yuumi.png",
        "tier": 4,
        "rank": 33,
        "winRate": 47.8394,
        "pickRate": 5.86256,
        "banRate": 8.96386
      },
      {
        "key": "xerath",
        "name": "远古巫灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Xerath.png",
        "tier": 4,
        "rank": 34,
        "winRate": 48.6512,
        "pickRate": 2.68194,
        "banRate": 7.12449
      },
      {
        "key": "brand",
        "name": "复仇焰魂",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Brand.png",
        "tier": 4,
        "rank": 35,
        "winRate": 49.2443,
        "pickRate": 1.9403,
        "banRate": 2.26092
      },
      {
        "key": "swain",
        "name": "诺克萨斯统领",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Swain.png",
        "tier": 4,
        "rank": 36,
        "winRate": 48.2917,
        "pickRate": 2.87582,
        "banRate": 2.14568
      },
      {
        "key": "amumu",
        "name": "殇之木乃伊",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Amumu.png",
        "tier": 4,
        "rank": 37,
        "winRate": 51.0009,
        "pickRate": 0.609946,
        "banRate": 0.8077549999999999
      },
      {
        "key": "pantheon",
        "name": "不屈之枪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Pantheon.png",
        "tier": 4,
        "rank": 38,
        "winRate": 47.924499999999995,
        "pickRate": 3.2659800000000003,
        "banRate": 3.10206
      },
      {
        "key": "hwei",
        "name": "异画师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Hwei.png",
        "tier": 5,
        "rank": 39,
        "winRate": 49.7724,
        "pickRate": 0.601616,
        "banRate": 2.30727
      },
      {
        "key": "camille",
        "name": "青钢影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Camille.png",
        "tier": 5,
        "rank": 40,
        "winRate": 48.259600000000006,
        "pickRate": 1.35729,
        "banRate": 1.8160800000000001
      },
      {
        "key": "zoe",
        "name": "暮光星灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Zoe.png",
        "tier": 5,
        "rank": 41,
        "winRate": 48.7977,
        "pickRate": 0.9206819999999999,
        "banRate": 3.9229399999999996
      },
      {
        "key": "leblanc",
        "name": "诡术妖姬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Leblanc.png",
        "tier": 5,
        "rank": 42,
        "winRate": 49.0557,
        "pickRate": 0.682752,
        "banRate": 16.4971
      },
      {
        "key": "shen",
        "name": "暮光之眼",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Shen.png",
        "tier": 5,
        "rank": 43,
        "winRate": 48.6518,
        "pickRate": 0.57982,
        "banRate": 0.562502
      },
      {
        "key": "shaco",
        "name": "恶魔小丑",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Shaco.png",
        "tier": 5,
        "rank": 44,
        "winRate": 47.119499999999995,
        "pickRate": 1.15085,
        "banRate": 17.5162
      },
      {
        "key": "sylas",
        "name": "解脱者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Sylas.png",
        "tier": 5,
        "rank": 45,
        "winRate": 46.4953,
        "pickRate": 1.25196,
        "banRate": 16.3739
      },
      {
        "key": "ashe",
        "name": "寒冰射手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Ashe.png",
        "tier": 5,
        "rank": 46,
        "winRate": 44.1159,
        "pickRate": 0.756356,
        "banRate": 1.41459
      }
    ]
  }
};
