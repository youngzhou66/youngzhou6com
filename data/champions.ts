/* eslint-disable */
// 本文件由 scripts/update-champions.mjs 自动生成，请勿手动编辑。
// 英雄数据来自 OP.GG（16.23 版本快照），可用 npm run update:champions 更新。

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
  "patch": "16.23",
  "updatedAt": "2026-11-25T11:58:08.236Z",
  "positions": {
    "top": [
      {
        "key": "malphite",
        "name": "熔岩巨兽",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Malphite.png",
        "tier": 1,
        "rank": 1,
        "winRate": 51.1471,
        "pickRate": 6.802379999999999,
        "banRate": 17.6698
      },
      {
        "key": "darius",
        "name": "诺克萨斯之手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Darius.png",
        "tier": 1,
        "rank": 2,
        "winRate": 51.0223,
        "pickRate": 6.926309999999999,
        "banRate": 14.972199999999999
      },
      {
        "key": "garen",
        "name": "德玛西亚之力",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Garen.png",
        "tier": 1,
        "rank": 3,
        "winRate": 50.933499999999995,
        "pickRate": 6.49753,
        "banRate": 4.45356
      },
      {
        "key": "camille",
        "name": "青钢影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Camille.png",
        "tier": 1,
        "rank": 4,
        "winRate": 51.0868,
        "pickRate": 4.70688,
        "banRate": 1.7636599999999998
      },
      {
        "key": "kayle",
        "name": "正义天使",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Kayle.png",
        "tier": 1,
        "rank": 5,
        "winRate": 52.167300000000004,
        "pickRate": 2.7575499999999997,
        "banRate": 1.80325
      },
      {
        "key": "ornn",
        "name": "山隐之焰",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Ornn.png",
        "tier": 1,
        "rank": 6,
        "winRate": 51.4179,
        "pickRate": 3.89657,
        "banRate": 0.553733
      },
      {
        "key": "gangplank",
        "name": "海洋之灾",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Gangplank.png",
        "tier": 1,
        "rank": 7,
        "winRate": 50.720200000000006,
        "pickRate": 4.81382,
        "banRate": 9.18624
      },
      {
        "key": "sett",
        "name": "腕豪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Sett.png",
        "tier": 1,
        "rank": 8,
        "winRate": 50.469699999999996,
        "pickRate": 5.4002799999999995,
        "banRate": 2.64514
      },
      {
        "key": "aatrox",
        "name": "暗裔剑魔",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Aatrox.png",
        "tier": 2,
        "rank": 9,
        "winRate": 49.955,
        "pickRate": 6.2578499999999995,
        "banRate": 6.91108
      },
      {
        "key": "shen",
        "name": "暮光之眼",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Shen.png",
        "tier": 2,
        "rank": 10,
        "winRate": 51.3193,
        "pickRate": 3.3390700000000004,
        "banRate": 0.706358
      },
      {
        "key": "renekton",
        "name": "荒漠屠夫",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Renekton.png",
        "tier": 2,
        "rank": 11,
        "winRate": 49.8659,
        "pickRate": 6.36055,
        "banRate": 4.65412
      },
      {
        "key": "mordekaiser",
        "name": "铁铠冥魂",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Mordekaiser.png",
        "tier": 2,
        "rank": 12,
        "winRate": 50.306,
        "pickRate": 5.02169,
        "banRate": 7.85646
      },
      {
        "key": "irelia",
        "name": "刀锋舞者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Irelia.png",
        "tier": 2,
        "rank": 13,
        "winRate": 50.344500000000004,
        "pickRate": 4.47199,
        "banRate": 13.8647
      },
      {
        "key": "yone",
        "name": "封魔剑魂",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Yone.png",
        "tier": 2,
        "rank": 14,
        "winRate": 49.208400000000005,
        "pickRate": 7.188840000000001,
        "banRate": 13.292499999999999
      },
      {
        "key": "fiora",
        "name": "无双剑姬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Fiora.png",
        "tier": 2,
        "rank": 15,
        "winRate": 50.5903,
        "pickRate": 4.14011,
        "banRate": 6.16946
      },
      {
        "key": "zaahen",
        "name": "不落魔锋",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Zaahen.png",
        "tier": 2,
        "rank": 16,
        "winRate": 50.885999999999996,
        "pickRate": 3.4294100000000003,
        "banRate": 1.29664
      },
      {
        "key": "singed",
        "name": "炼金术士",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Singed.png",
        "tier": 2,
        "rank": 17,
        "winRate": 51.7328,
        "pickRate": 2.17233,
        "banRate": 0.69953
      },
      {
        "key": "sion",
        "name": "亡灵战神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Sion.png",
        "tier": 2,
        "rank": 18,
        "winRate": 50.571299999999994,
        "pickRate": 3.7504799999999996,
        "banRate": 0.765327
      },
      {
        "key": "jax",
        "name": "武器大师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Jax.png",
        "tier": 2,
        "rank": 19,
        "winRate": 49.093599999999995,
        "pickRate": 6.79844,
        "banRate": 10.143699999999999
      },
      {
        "key": "drmundo",
        "name": "祖安狂人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/DrMundo.png",
        "tier": 3,
        "rank": 20,
        "winRate": 50.381600000000006,
        "pickRate": 3.4901,
        "banRate": 2.44194
      },
      {
        "key": "pantheon",
        "name": "不屈之枪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Pantheon.png",
        "tier": 3,
        "rank": 21,
        "winRate": 50.2533,
        "pickRate": 3.5056200000000004,
        "banRate": 3.39473
      },
      {
        "key": "teemo",
        "name": "迅捷斥候",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Teemo.png",
        "tier": 3,
        "rank": 22,
        "winRate": 50.2115,
        "pickRate": 3.5408299999999997,
        "banRate": 6.50076
      },
      {
        "key": "kled",
        "name": "暴怒骑士",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Kled.png",
        "tier": 3,
        "rank": 23,
        "winRate": 51.7234,
        "pickRate": 1.74741,
        "banRate": 0.958216
      },
      {
        "key": "olaf",
        "name": "狂战士",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Olaf.png",
        "tier": 3,
        "rank": 24,
        "winRate": 50.2723,
        "pickRate": 3.48802,
        "banRate": 4.03528
      },
      {
        "key": "chogath",
        "name": "虚空恐惧",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Chogath.png",
        "tier": 3,
        "rank": 25,
        "winRate": 50.4281,
        "pickRate": 2.89492,
        "banRate": 7.3264700000000005
      },
      {
        "key": "tryndamere",
        "name": "蛮族之王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Tryndamere.png",
        "tier": 3,
        "rank": 26,
        "winRate": 50.6613,
        "pickRate": 2.73802,
        "banRate": 2.62311
      },
      {
        "key": "akali",
        "name": "离群之刺",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Akali.png",
        "tier": 3,
        "rank": 27,
        "winRate": 49.522800000000004,
        "pickRate": 3.6326400000000003,
        "banRate": 18.6553
      },
      {
        "key": "urgot",
        "name": "无畏战车",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Urgot.png",
        "tier": 3,
        "rank": 28,
        "winRate": 51.02759999999999,
        "pickRate": 2.16785,
        "banRate": 0.741812
      },
      {
        "key": "warwick",
        "name": "祖安怒兽",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Warwick.png",
        "tier": 3,
        "rank": 29,
        "winRate": 51.8604,
        "pickRate": 1.3759199999999998,
        "banRate": 1.52678
      },
      {
        "key": "nasus",
        "name": "沙漠死神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Nasus.png",
        "tier": 3,
        "rank": 30,
        "winRate": 50.1398,
        "pickRate": 3.09267,
        "banRate": 7.62958
      },
      {
        "key": "illaoi",
        "name": "海兽祭司",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Illaoi.png",
        "tier": 3,
        "rank": 31,
        "winRate": 50.5027,
        "pickRate": 2.47278,
        "banRate": 5.5966700000000005
      },
      {
        "key": "gwen",
        "name": "灵罗娃娃",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Gwen.png",
        "tier": 3,
        "rank": 32,
        "winRate": 49.9625,
        "pickRate": 3.08773,
        "banRate": 3.48379
      },
      {
        "key": "gnar",
        "name": "迷失之牙",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Gnar.png",
        "tier": 4,
        "rank": 33,
        "winRate": 49.0231,
        "pickRate": 4.6597800000000005,
        "banRate": 1.59751
      },
      {
        "key": "riven",
        "name": "放逐之刃",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Riven.png",
        "tier": 4,
        "rank": 34,
        "winRate": 49.791999999999994,
        "pickRate": 2.63601,
        "banRate": 1.50641
      },
      {
        "key": "ambessa",
        "name": "铁血狼母",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Ambessa.png",
        "tier": 4,
        "rank": 35,
        "winRate": 48.4752,
        "pickRate": 4.324730000000001,
        "banRate": 4.90641
      },
      {
        "key": "gragas",
        "name": "酒桶",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Gragas.png",
        "tier": 4,
        "rank": 36,
        "winRate": 49.6526,
        "pickRate": 2.46706,
        "banRate": 0.789771
      },
      {
        "key": "poppy",
        "name": "圣锤之毅",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Poppy.png",
        "tier": 4,
        "rank": 37,
        "winRate": 51.2713,
        "pickRate": 1.0689799999999998,
        "banRate": 3.30304
      },
      {
        "key": "volibear",
        "name": "不灭狂雷",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Volibear.png",
        "tier": 4,
        "rank": 38,
        "winRate": 48.7354,
        "pickRate": 3.68816,
        "banRate": 1.86281
      },
      {
        "key": "jayce",
        "name": "未来守护者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Jayce.png",
        "tier": 4,
        "rank": 39,
        "winRate": 47.6995,
        "pickRate": 5.5685400000000005,
        "banRate": 8.39202
      },
      {
        "key": "yasuo",
        "name": "疾风剑豪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Yasuo.png",
        "tier": 4,
        "rank": 40,
        "winRate": 48.4371,
        "pickRate": 3.08055,
        "banRate": 25.172299999999996
      },
      {
        "key": "kennen",
        "name": "狂暴之心",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Kennen.png",
        "tier": 4,
        "rank": 41,
        "winRate": 49.8691,
        "pickRate": 1.94632,
        "banRate": 1.3542
      },
      {
        "key": "quinn",
        "name": "德玛西亚之翼",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Quinn.png",
        "tier": 4,
        "rank": 42,
        "winRate": 51.17359999999999,
        "pickRate": 0.950765,
        "banRate": 0.808783
      },
      {
        "key": "lissandra",
        "name": "冰霜女巫",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Lissandra.png",
        "tier": 4,
        "rank": 43,
        "winRate": 52.18899999999999,
        "pickRate": 0.5326390000000001,
        "banRate": 3.9836000000000005
      },
      {
        "key": "yorick",
        "name": "牧魂人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Yorick.png",
        "tier": 4,
        "rank": 44,
        "winRate": 48.8029,
        "pickRate": 2.76713,
        "banRate": 5.53775
      },
      {
        "key": "tahmkench",
        "name": "河流之王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/TahmKench.png",
        "tier": 4,
        "rank": 45,
        "winRate": 49.7892,
        "pickRate": 1.68532,
        "banRate": 2.06719
      },
      {
        "key": "anivia",
        "name": "冰晶凤凰",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Anivia.png",
        "tier": 4,
        "rank": 46,
        "winRate": 51.500800000000005,
        "pickRate": 0.684292,
        "banRate": 2.19267
      },
      {
        "key": "monkeyking",
        "name": "齐天大圣",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/MonkeyKing.png",
        "tier": 4,
        "rank": 47,
        "winRate": 50.6421,
        "pickRate": 0.925979,
        "banRate": 5.873550000000001
      },
      {
        "key": "vladimir",
        "name": "猩红收割者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Vladimir.png",
        "tier": 4,
        "rank": 48,
        "winRate": 50.0899,
        "pickRate": 1.20272,
        "banRate": 6.36954
      },
      {
        "key": "sylas",
        "name": "解脱者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Sylas.png",
        "tier": 4,
        "rank": 49,
        "winRate": 49.6169,
        "pickRate": 1.18913,
        "banRate": 16.4986
      },
      {
        "key": "ksante",
        "name": "纳祖芒荣耀",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/KSante.png",
        "tier": 5,
        "rank": 50,
        "winRate": 47.0008,
        "pickRate": 4.60333,
        "banRate": 3.00511
      },
      {
        "key": "heimerdinger",
        "name": "大发明家",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Heimerdinger.png",
        "tier": 5,
        "rank": 51,
        "winRate": 49.7256,
        "pickRate": 1.12551,
        "banRate": 2.04032
      },
      {
        "key": "aurora",
        "name": "双界灵兔",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Aurora.png",
        "tier": 5,
        "rank": 52,
        "winRate": 50.6229,
        "pickRate": 0.694175,
        "banRate": 1.29006
      },
      {
        "key": "swain",
        "name": "诺克萨斯统领",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Swain.png",
        "tier": 5,
        "rank": 53,
        "winRate": 50.7844,
        "pickRate": 0.625067,
        "banRate": 2.10788
      },
      {
        "key": "trundle",
        "name": "巨魔之王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Trundle.png",
        "tier": 5,
        "rank": 54,
        "winRate": 48.648799999999994,
        "pickRate": 1.64579,
        "banRate": 0.451484
      },
      {
        "key": "maokai",
        "name": "扭曲树精",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Maokai.png",
        "tier": 5,
        "rank": 55,
        "winRate": 50.4046,
        "pickRate": 0.582134,
        "banRate": 0.180337
      },
      {
        "key": "vayne",
        "name": "暗夜猎手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Vayne.png",
        "tier": 5,
        "rank": 56,
        "winRate": 47.515800000000006,
        "pickRate": 1.7126599999999998,
        "banRate": 3.62171
      },
      {
        "key": "rumble",
        "name": "机械公敌",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Rumble.png",
        "tier": 5,
        "rank": 57,
        "winRate": 47.117599999999996,
        "pickRate": 1.60865,
        "banRate": 0.571955
      },
      {
        "key": "ryze",
        "name": "符文法师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Ryze.png",
        "tier": 5,
        "rank": 58,
        "winRate": 49.1646,
        "pickRate": 0.522214,
        "banRate": 0.287051
      }
    ],
    "jungle": [
      {
        "key": "monkeyking",
        "name": "齐天大圣",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/MonkeyKing.png",
        "tier": 1,
        "rank": 1,
        "winRate": 51.77310000000001,
        "pickRate": 6.96532,
        "banRate": 6.17688
      },
      {
        "key": "lillia",
        "name": "含羞蓓蕾",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Lillia.png",
        "tier": 1,
        "rank": 2,
        "winRate": 51.846199999999996,
        "pickRate": 4.7819,
        "banRate": 5.5507599999999995
      },
      {
        "key": "chogath",
        "name": "虚空恐惧",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Chogath.png",
        "tier": 1,
        "rank": 3,
        "winRate": 51.544900000000005,
        "pickRate": 5.034050000000001,
        "banRate": 7.35854
      },
      {
        "key": "viego",
        "name": "破败之王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Viego.png",
        "tier": 1,
        "rank": 4,
        "winRate": 50.222,
        "pickRate": 8.17528,
        "banRate": 6.34623
      },
      {
        "key": "jarvaniv",
        "name": "德玛西亚皇子",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/JarvanIV.png",
        "tier": 1,
        "rank": 5,
        "winRate": 50.26969999999999,
        "pickRate": 7.78301,
        "banRate": 1.9751500000000002
      },
      {
        "key": "briar",
        "name": "狂厄蔷薇",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Briar.png",
        "tier": 1,
        "rank": 6,
        "winRate": 51.6108,
        "pickRate": 3.9586099999999997,
        "banRate": 8.03063
      },
      {
        "key": "shyvana",
        "name": "龙血武姬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Shyvana.png",
        "tier": 1,
        "rank": 7,
        "winRate": 51.4679,
        "pickRate": 3.76907,
        "banRate": 4.20436
      },
      {
        "key": "leesin",
        "name": "盲僧",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/LeeSin.png",
        "tier": 1,
        "rank": 8,
        "winRate": 48.422399999999996,
        "pickRate": 13.1015,
        "banRate": 15.6972
      },
      {
        "key": "kayn",
        "name": "影流之镰",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Kayn.png",
        "tier": 1,
        "rank": 9,
        "winRate": 50.042699999999996,
        "pickRate": 6.28782,
        "banRate": 5.24482
      },
      {
        "key": "ekko",
        "name": "时间刺客",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Ekko.png",
        "tier": 1,
        "rank": 10,
        "winRate": 50.686,
        "pickRate": 4.3963,
        "banRate": 4.34482
      },
      {
        "key": "talon",
        "name": "刀锋之影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Talon.png",
        "tier": 2,
        "rank": 11,
        "winRate": 50.237500000000004,
        "pickRate": 5.12076,
        "banRate": 8.96162
      },
      {
        "key": "elise",
        "name": "蜘蛛女皇",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Elise.png",
        "tier": 2,
        "rank": 12,
        "winRate": 51.5184,
        "pickRate": 2.921,
        "banRate": 2.05598
      },
      {
        "key": "shaco",
        "name": "恶魔小丑",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Shaco.png",
        "tier": 2,
        "rank": 13,
        "winRate": 50.428399999999996,
        "pickRate": 4.191269999999999,
        "banRate": 17.7649
      },
      {
        "key": "naafiri",
        "name": "百裂冥犬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Naafiri.png",
        "tier": 2,
        "rank": 14,
        "winRate": 50.14960000000001,
        "pickRate": 4.94949,
        "banRate": 11.5951
      },
      {
        "key": "graves",
        "name": "法外狂徒",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Graves.png",
        "tier": 2,
        "rank": 15,
        "winRate": 49.319,
        "pickRate": 7.368869999999999,
        "banRate": 8.44735
      },
      {
        "key": "warwick",
        "name": "祖安怒兽",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Warwick.png",
        "tier": 2,
        "rank": 16,
        "winRate": 51.504099999999994,
        "pickRate": 2.73706,
        "banRate": 1.5640500000000002
      },
      {
        "key": "belveth",
        "name": "虚空女皇",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Belveth.png",
        "tier": 2,
        "rank": 17,
        "winRate": 51.518299999999996,
        "pickRate": 2.6205800000000004,
        "banRate": 4.08762
      },
      {
        "key": "sylas",
        "name": "解脱者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Sylas.png",
        "tier": 2,
        "rank": 18,
        "winRate": 49.3073,
        "pickRate": 5.94896,
        "banRate": 16.9772
      },
      {
        "key": "masteryi",
        "name": "无极剑圣",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/MasterYi.png",
        "tier": 2,
        "rank": 19,
        "winRate": 49.7667,
        "pickRate": 5.17923,
        "banRate": 14.9153
      },
      {
        "key": "zyra",
        "name": "荆棘之兴",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Zyra.png",
        "tier": 2,
        "rank": 20,
        "winRate": 51.9035,
        "pickRate": 2.00754,
        "banRate": 5.020630000000001
      },
      {
        "key": "hecarim",
        "name": "战争之影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Hecarim.png",
        "tier": 2,
        "rank": 21,
        "winRate": 49.782,
        "pickRate": 5.08638,
        "banRate": 8.45966
      },
      {
        "key": "khazix",
        "name": "虚空掠夺者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Khazix.png",
        "tier": 2,
        "rank": 22,
        "winRate": 49.5002,
        "pickRate": 5.74254,
        "banRate": 3.74064
      },
      {
        "key": "zaahen",
        "name": "不落魔锋",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Zaahen.png",
        "tier": 2,
        "rank": 23,
        "winRate": 52.692099999999996,
        "pickRate": 1.25416,
        "banRate": 1.23595
      },
      {
        "key": "zac",
        "name": "生化魔人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Zac.png",
        "tier": 3,
        "rank": 24,
        "winRate": 51.0587,
        "pickRate": 2.51146,
        "banRate": 1.10072
      },
      {
        "key": "vi",
        "name": "皮城执法官",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Vi.png",
        "tier": 3,
        "rank": 25,
        "winRate": 49.1404,
        "pickRate": 5.7129199999999996,
        "banRate": 2.0097400000000003
      },
      {
        "key": "reksai",
        "name": "虚空遁地兽",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/RekSai.png",
        "tier": 3,
        "rank": 26,
        "winRate": 52.0386,
        "pickRate": 1.4247400000000001,
        "banRate": 0.594304
      },
      {
        "key": "evelynn",
        "name": "痛苦之拥",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Evelynn.png",
        "tier": 3,
        "rank": 27,
        "winRate": 50.483999999999995,
        "pickRate": 2.90956,
        "banRate": 2.53505
      },
      {
        "key": "sejuani",
        "name": "北地之怒",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Sejuani.png",
        "tier": 3,
        "rank": 28,
        "winRate": 51.04729999999999,
        "pickRate": 2.23107,
        "banRate": 0.275397
      },
      {
        "key": "taliyah",
        "name": "岩雀",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Taliyah.png",
        "tier": 3,
        "rank": 29,
        "winRate": 50.293299999999995,
        "pickRate": 3.0214399999999997,
        "banRate": 1.9025500000000002
      },
      {
        "key": "nidalee",
        "name": "狂野女猎手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Nidalee.png",
        "tier": 3,
        "rank": 30,
        "winRate": 50.578599999999994,
        "pickRate": 2.50663,
        "banRate": 2.27486
      },
      {
        "key": "kindred",
        "name": "永猎双子",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Kindred.png",
        "tier": 3,
        "rank": 31,
        "winRate": 50.4448,
        "pickRate": 2.56211,
        "banRate": 1.83046
      },
      {
        "key": "diana",
        "name": "皎月女神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Diana.png",
        "tier": 3,
        "rank": 32,
        "winRate": 49.837199999999996,
        "pickRate": 3.25172,
        "banRate": 3.3400600000000003
      },
      {
        "key": "xinzhao",
        "name": "德邦总管",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/XinZhao.png",
        "tier": 3,
        "rank": 33,
        "winRate": 50.223600000000005,
        "pickRate": 2.79707,
        "banRate": 0.596276
      },
      {
        "key": "darius",
        "name": "诺克萨斯之手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Darius.png",
        "tier": 3,
        "rank": 34,
        "winRate": 51.778800000000004,
        "pickRate": 1.11297,
        "banRate": 14.6401
      },
      {
        "key": "fiddlesticks",
        "name": "远古恐惧",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Fiddlesticks.png",
        "tier": 3,
        "rank": 35,
        "winRate": 51.0971,
        "pickRate": 1.8255299999999999,
        "banRate": 1.08512
      },
      {
        "key": "rammus",
        "name": "披甲龙龟",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Rammus.png",
        "tier": 3,
        "rank": 36,
        "winRate": 51.7385,
        "pickRate": 1.32637,
        "banRate": 3.30796
      },
      {
        "key": "nocturne",
        "name": "永恒梦魇",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Nocturne.png",
        "tier": 3,
        "rank": 37,
        "winRate": 49.1351,
        "pickRate": 4.2677,
        "banRate": 8.45949
      },
      {
        "key": "sion",
        "name": "亡灵战神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Sion.png",
        "tier": 3,
        "rank": 38,
        "winRate": 52.298100000000005,
        "pickRate": 0.9082359999999999,
        "banRate": 0.701079
      },
      {
        "key": "nunu",
        "name": "雪原双子",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Nunu.png",
        "tier": 3,
        "rank": 39,
        "winRate": 50.602999999999994,
        "pickRate": 2.0423,
        "banRate": 0.547641
      },
      {
        "key": "ivern",
        "name": "翠神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Ivern.png",
        "tier": 3,
        "rank": 40,
        "winRate": 52.0798,
        "pickRate": 0.985125,
        "banRate": 0.310736
      },
      {
        "key": "amumu",
        "name": "殇之木乃伊",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Amumu.png",
        "tier": 4,
        "rank": 41,
        "winRate": 50.456500000000005,
        "pickRate": 1.8321299999999998,
        "banRate": 0.92376
      },
      {
        "key": "udyr",
        "name": "兽灵行者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Udyr.png",
        "tier": 4,
        "rank": 42,
        "winRate": 50.476299999999995,
        "pickRate": 1.73989,
        "banRate": 0.9599500000000001
      },
      {
        "key": "gwen",
        "name": "灵罗娃娃",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Gwen.png",
        "tier": 4,
        "rank": 43,
        "winRate": 51.27589999999999,
        "pickRate": 1.04951,
        "banRate": 3.41909
      },
      {
        "key": "drmundo",
        "name": "祖安狂人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/DrMundo.png",
        "tier": 4,
        "rank": 44,
        "winRate": 50.9865,
        "pickRate": 1.17842,
        "banRate": 2.36087
      },
      {
        "key": "rengar",
        "name": "傲之追猎者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Rengar.png",
        "tier": 4,
        "rank": 45,
        "winRate": 48.2165,
        "pickRate": 3.8464199999999997,
        "banRate": 7.84115
      },
      {
        "key": "aatrox",
        "name": "暗裔剑魔",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Aatrox.png",
        "tier": 4,
        "rank": 46,
        "winRate": 51.0323,
        "pickRate": 0.962641,
        "banRate": 6.60799
      },
      {
        "key": "skarner",
        "name": "上古领主",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Skarner.png",
        "tier": 4,
        "rank": 47,
        "winRate": 50.5645,
        "pickRate": 1.19615,
        "banRate": 0.28112800000000004
      },
      {
        "key": "qiyana",
        "name": "元素女皇",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Qiyana.png",
        "tier": 4,
        "rank": 48,
        "winRate": 46.383799999999994,
        "pickRate": 5.79304,
        "banRate": 14.972
      },
      {
        "key": "volibear",
        "name": "不灭狂雷",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Volibear.png",
        "tier": 5,
        "rank": 49,
        "winRate": 49.910399999999996,
        "pickRate": 0.899258,
        "banRate": 1.7868499999999998
      },
      {
        "key": "gragas",
        "name": "酒桶",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Gragas.png",
        "tier": 5,
        "rank": 50,
        "winRate": 50.192099999999996,
        "pickRate": 0.7989649999999999,
        "banRate": 0.7452409999999999
      },
      {
        "key": "fizz",
        "name": "潮汐海灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Fizz.png",
        "tier": 5,
        "rank": 51,
        "winRate": 50.416399999999996,
        "pickRate": 0.654166,
        "banRate": 6.418690000000001
      },
      {
        "key": "trundle",
        "name": "巨魔之王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Trundle.png",
        "tier": 5,
        "rank": 52,
        "winRate": 50.3142,
        "pickRate": 0.7326659999999999,
        "banRate": 0.42918100000000003
      },
      {
        "key": "zed",
        "name": "影流之主",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Zed.png",
        "tier": 5,
        "rank": 53,
        "winRate": 46.5778,
        "pickRate": 2.6413699999999998,
        "banRate": 25.0428
      },
      {
        "key": "jax",
        "name": "武器大师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Jax.png",
        "tier": 5,
        "rank": 54,
        "winRate": 49.3402,
        "pickRate": 0.819914,
        "banRate": 9.78586
      },
      {
        "key": "maokai",
        "name": "扭曲树精",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Maokai.png",
        "tier": 5,
        "rank": 55,
        "winRate": 50.419000000000004,
        "pickRate": 0.558554,
        "banRate": 0.18338300000000002
      },
      {
        "key": "quinn",
        "name": "德玛西亚之翼",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Quinn.png",
        "tier": 5,
        "rank": 56,
        "winRate": 49.4698,
        "pickRate": 0.861197,
        "banRate": 0.802001
      },
      {
        "key": "karthus",
        "name": "死亡颂唱者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Karthus.png",
        "tier": 5,
        "rank": 57,
        "winRate": 48.3472,
        "pickRate": 1.41607,
        "banRate": 0.942573
      },
      {
        "key": "jayce",
        "name": "未来守护者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Jayce.png",
        "tier": 5,
        "rank": 58,
        "winRate": 45.401799999999994,
        "pickRate": 4.22956,
        "banRate": 8.377519999999999
      },
      {
        "key": "pantheon",
        "name": "不屈之枪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Pantheon.png",
        "tier": 5,
        "rank": 59,
        "winRate": 48.1016,
        "pickRate": 1.02065,
        "banRate": 3.27791
      },
      {
        "key": "malphite",
        "name": "熔岩巨兽",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Malphite.png",
        "tier": 5,
        "rank": 60,
        "winRate": 48.4206,
        "pickRate": 0.702049,
        "banRate": 16.688
      },
      {
        "key": "ambessa",
        "name": "铁血狼母",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Ambessa.png",
        "tier": 5,
        "rank": 61,
        "winRate": 46.7341,
        "pickRate": 0.7965099999999999,
        "banRate": 4.67961
      },
      {
        "key": "locke",
        "name": "灰烬驱魔人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Locke.png",
        "tier": 5,
        "rank": 62,
        "winRate": 44.968,
        "pickRate": 0.814312,
        "banRate": 24.6199
      }
    ],
    "mid": [
      {
        "key": "ahri",
        "name": "九尾妖狐",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Ahri.png",
        "tier": 1,
        "rank": 1,
        "winRate": 51.296699999999994,
        "pickRate": 11.4427,
        "banRate": 4.14476
      },
      {
        "key": "ekko",
        "name": "时间刺客",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Ekko.png",
        "tier": 1,
        "rank": 2,
        "winRate": 52.48969999999999,
        "pickRate": 5.303999999999999,
        "banRate": 4.344930000000001
      },
      {
        "key": "katarina",
        "name": "不祥之刃",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Katarina.png",
        "tier": 1,
        "rank": 3,
        "winRate": 51.1339,
        "pickRate": 6.04513,
        "banRate": 12.914900000000001
      },
      {
        "key": "twistedfate",
        "name": "卡牌大师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/TwistedFate.png",
        "tier": 1,
        "rank": 4,
        "winRate": 50.6601,
        "pickRate": 7.29793,
        "banRate": 2.35605
      },
      {
        "key": "annie",
        "name": "黑暗之女",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Annie.png",
        "tier": 1,
        "rank": 5,
        "winRate": 52.57469999999999,
        "pickRate": 2.93182,
        "banRate": 0.804563
      },
      {
        "key": "fizz",
        "name": "潮汐海灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Fizz.png",
        "tier": 2,
        "rank": 6,
        "winRate": 51.12910000000001,
        "pickRate": 4.570790000000001,
        "banRate": 7.03787
      },
      {
        "key": "vladimir",
        "name": "猩红收割者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Vladimir.png",
        "tier": 2,
        "rank": 7,
        "winRate": 51.316700000000004,
        "pickRate": 4.01801,
        "banRate": 6.48737
      },
      {
        "key": "yone",
        "name": "封魔剑魂",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Yone.png",
        "tier": 2,
        "rank": 8,
        "winRate": 49.8206,
        "pickRate": 6.90871,
        "banRate": 13.2876
      },
      {
        "key": "zed",
        "name": "影流之主",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Zed.png",
        "tier": 2,
        "rank": 9,
        "winRate": 49.416,
        "pickRate": 7.7201900000000006,
        "banRate": 25.3482
      },
      {
        "key": "lissandra",
        "name": "冰霜女巫",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Lissandra.png",
        "tier": 2,
        "rank": 10,
        "winRate": 50.6466,
        "pickRate": 5.36266,
        "banRate": 4.35132
      },
      {
        "key": "xerath",
        "name": "远古巫灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Xerath.png",
        "tier": 2,
        "rank": 11,
        "winRate": 51.1325,
        "pickRate": 3.99802,
        "banRate": 7.712670000000001
      },
      {
        "key": "yasuo",
        "name": "疾风剑豪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Yasuo.png",
        "tier": 2,
        "rank": 12,
        "winRate": 49.3311,
        "pickRate": 7.5672299999999995,
        "banRate": 25.302000000000003
      },
      {
        "key": "galio",
        "name": "正义巨像",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Galio.png",
        "tier": 2,
        "rank": 13,
        "winRate": 50.652699999999996,
        "pickRate": 4.8387899999999995,
        "banRate": 2.6196
      },
      {
        "key": "vex",
        "name": "愁云使者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Vex.png",
        "tier": 2,
        "rank": 14,
        "winRate": 51.9289,
        "pickRate": 2.65978,
        "banRate": 3.92824
      },
      {
        "key": "hwei",
        "name": "异画师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Hwei.png",
        "tier": 2,
        "rank": 15,
        "winRate": 51.0505,
        "pickRate": 3.61635,
        "banRate": 2.25969
      },
      {
        "key": "viktor",
        "name": "奥术先驱",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Viktor.png",
        "tier": 2,
        "rank": 16,
        "winRate": 49.1211,
        "pickRate": 7.97293,
        "banRate": 8.58358
      },
      {
        "key": "lux",
        "name": "光辉女郎",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Lux.png",
        "tier": 2,
        "rank": 17,
        "winRate": 50.6814,
        "pickRate": 3.82363,
        "banRate": 3.9053400000000003
      },
      {
        "key": "akali",
        "name": "离群之刺",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Akali.png",
        "tier": 3,
        "rank": 18,
        "winRate": 48.6205,
        "pickRate": 7.670299999999999,
        "banRate": 18.706
      },
      {
        "key": "leblanc",
        "name": "诡术妖姬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Leblanc.png",
        "tier": 3,
        "rank": 19,
        "winRate": 49.689499999999995,
        "pickRate": 4.90112,
        "banRate": 18.4606
      },
      {
        "key": "malzahar",
        "name": "虚空先知",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Malzahar.png",
        "tier": 3,
        "rank": 20,
        "winRate": 49.8807,
        "pickRate": 4.57384,
        "banRate": 8.5463
      },
      {
        "key": "diana",
        "name": "皎月女神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Diana.png",
        "tier": 3,
        "rank": 21,
        "winRate": 50.6348,
        "pickRate": 3.26894,
        "banRate": 3.3367500000000003
      },
      {
        "key": "aurora",
        "name": "双界灵兔",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Aurora.png",
        "tier": 3,
        "rank": 22,
        "winRate": 51.1374,
        "pickRate": 2.59562,
        "banRate": 1.37602
      },
      {
        "key": "syndra",
        "name": "暗黑元首",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Syndra.png",
        "tier": 3,
        "rank": 23,
        "winRate": 48.6246,
        "pickRate": 7.768020000000001,
        "banRate": 7.83329
      },
      {
        "key": "zoe",
        "name": "暮光星灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Zoe.png",
        "tier": 3,
        "rank": 24,
        "winRate": 50.639599999999994,
        "pickRate": 3.09523,
        "banRate": 3.90369
      },
      {
        "key": "locke",
        "name": "灰烬驱魔人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Locke.png",
        "tier": 3,
        "rank": 25,
        "winRate": 49.0012,
        "pickRate": 5.499140000000001,
        "banRate": 26.3509
      },
      {
        "key": "sylas",
        "name": "解脱者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Sylas.png",
        "tier": 3,
        "rank": 26,
        "winRate": 48.6213,
        "pickRate": 6.429550000000001,
        "banRate": 16.9692
      },
      {
        "key": "kassadin",
        "name": "虚空行者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Kassadin.png",
        "tier": 3,
        "rank": 27,
        "winRate": 50.24960000000001,
        "pickRate": 3.5451,
        "banRate": 2.88638
      },
      {
        "key": "veigar",
        "name": "邪恶小法师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Veigar.png",
        "tier": 3,
        "rank": 28,
        "winRate": 50.405,
        "pickRate": 3.12674,
        "banRate": 0.917584
      },
      {
        "key": "talon",
        "name": "刀锋之影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Talon.png",
        "tier": 4,
        "rank": 29,
        "winRate": 50.635200000000005,
        "pickRate": 1.76546,
        "banRate": 8.862499999999999
      },
      {
        "key": "velkoz",
        "name": "虚空之眼",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Velkoz.png",
        "tier": 4,
        "rank": 30,
        "winRate": 51.3771,
        "pickRate": 1.28248,
        "banRate": 2.4248499999999997
      },
      {
        "key": "akshan",
        "name": "影哨",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Akshan.png",
        "tier": 4,
        "rank": 31,
        "winRate": 50.0683,
        "pickRate": 2.2896300000000003,
        "banRate": 2.15994
      },
      {
        "key": "aurelionsol",
        "name": "铸星龙王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/AurelionSol.png",
        "tier": 4,
        "rank": 32,
        "winRate": 50.625,
        "pickRate": 1.7638500000000001,
        "banRate": 0.629213
      },
      {
        "key": "taliyah",
        "name": "岩雀",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Taliyah.png",
        "tier": 4,
        "rank": 33,
        "winRate": 49.6051,
        "pickRate": 2.6272,
        "banRate": 1.8991600000000002
      },
      {
        "key": "anivia",
        "name": "冰晶凤凰",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Anivia.png",
        "tier": 4,
        "rank": 34,
        "winRate": 49.6455,
        "pickRate": 2.09799,
        "banRate": 2.33446
      },
      {
        "key": "irelia",
        "name": "刀锋舞者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Irelia.png",
        "tier": 4,
        "rank": 35,
        "winRate": 48.7417,
        "pickRate": 2.49187,
        "banRate": 13.8216
      },
      {
        "key": "orianna",
        "name": "发条魔灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Orianna.png",
        "tier": 4,
        "rank": 36,
        "winRate": 47.4802,
        "pickRate": 4.86679,
        "banRate": 0.705598
      },
      {
        "key": "mel",
        "name": "流光镜影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Mel.png",
        "tier": 4,
        "rank": 37,
        "winRate": 49.4845,
        "pickRate": 1.8647799999999999,
        "banRate": 5.2431
      },
      {
        "key": "riven",
        "name": "放逐之刃",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Riven.png",
        "tier": 4,
        "rank": 38,
        "winRate": 51.977,
        "pickRate": 0.557589,
        "banRate": 1.43533
      },
      {
        "key": "kayle",
        "name": "正义天使",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Kayle.png",
        "tier": 4,
        "rank": 39,
        "winRate": 51.9823,
        "pickRate": 0.552248,
        "banRate": 1.66273
      },
      {
        "key": "azir",
        "name": "沙漠皇帝",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Azir.png",
        "tier": 4,
        "rank": 40,
        "winRate": 48.2407,
        "pickRate": 2.87499,
        "banRate": 0.542478
      },
      {
        "key": "swain",
        "name": "诺克萨斯统领",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Swain.png",
        "tier": 4,
        "rank": 41,
        "winRate": 51.156,
        "pickRate": 0.7028409999999999,
        "banRate": 2.11497
      },
      {
        "key": "qiyana",
        "name": "元素女皇",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Qiyana.png",
        "tier": 4,
        "rank": 42,
        "winRate": 48.3667,
        "pickRate": 2.10425,
        "banRate": 14.871799999999999
      },
      {
        "key": "pantheon",
        "name": "不屈之枪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Pantheon.png",
        "tier": 4,
        "rank": 43,
        "winRate": 50.4332,
        "pickRate": 0.8805149999999999,
        "banRate": 3.25789
      },
      {
        "key": "naafiri",
        "name": "百裂冥犬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Naafiri.png",
        "tier": 4,
        "rank": 44,
        "winRate": 50.0264,
        "pickRate": 0.8654109999999999,
        "banRate": 11.3064
      },
      {
        "key": "sion",
        "name": "亡灵战神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Sion.png",
        "tier": 4,
        "rank": 45,
        "winRate": 50.721799999999995,
        "pickRate": 0.655313,
        "banRate": 0.718726
      },
      {
        "key": "ziggs",
        "name": "爆破鬼才",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Ziggs.png",
        "tier": 4,
        "rank": 46,
        "winRate": 50.478100000000005,
        "pickRate": 0.670113,
        "banRate": 0.720912
      },
      {
        "key": "malphite",
        "name": "熔岩巨兽",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Malphite.png",
        "tier": 4,
        "rank": 47,
        "winRate": 49.9039,
        "pickRate": 0.674767,
        "banRate": 16.865099999999998
      },
      {
        "key": "cassiopeia",
        "name": "魔蛇之拥",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Cassiopeia.png",
        "tier": 5,
        "rank": 48,
        "winRate": 47.3995,
        "pickRate": 1.43307,
        "banRate": 1.31188
      },
      {
        "key": "ryze",
        "name": "符文法师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Ryze.png",
        "tier": 5,
        "rank": 49,
        "winRate": 46.9755,
        "pickRate": 1.7555399999999999,
        "banRate": 0.311327
      },
      {
        "key": "brand",
        "name": "复仇焰魂",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Brand.png",
        "tier": 5,
        "rank": 50,
        "winRate": 49.2578,
        "pickRate": 0.534473,
        "banRate": 2.33806
      },
      {
        "key": "tristana",
        "name": "麦林炮手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Tristana.png",
        "tier": 5,
        "rank": 51,
        "winRate": 47.3628,
        "pickRate": 0.575669,
        "banRate": 3.68731
      },
      {
        "key": "ezreal",
        "name": "探险家",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Ezreal.png",
        "tier": 5,
        "rank": 52,
        "winRate": 42.5499,
        "pickRate": 1.5784699999999998,
        "banRate": 6.924180000000001
      },
      {
        "key": "smolder",
        "name": "炽炎雏龙",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Smolder.png",
        "tier": 5,
        "rank": 53,
        "winRate": 45.0868,
        "pickRate": 0.505408,
        "banRate": 1.64755
      }
    ],
    "adc": [
      {
        "key": "jhin",
        "name": "戏命师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Jhin.png",
        "tier": 1,
        "rank": 1,
        "winRate": 50.1584,
        "pickRate": 19.6279,
        "banRate": 3.30718
      },
      {
        "key": "xayah",
        "name": "逆羽",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Xayah.png",
        "tier": 1,
        "rank": 2,
        "winRate": 51.35189999999999,
        "pickRate": 9.13935,
        "banRate": 4.92764
      },
      {
        "key": "kaisa",
        "name": "虚空之女",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Kaisa.png",
        "tier": 1,
        "rank": 3,
        "winRate": 49.650800000000004,
        "pickRate": 21.6701,
        "banRate": 5.3322899999999995
      },
      {
        "key": "jinx",
        "name": "暴走萝莉",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Jinx.png",
        "tier": 1,
        "rank": 4,
        "winRate": 50.858599999999996,
        "pickRate": 9.68765,
        "banRate": 3.86675
      },
      {
        "key": "missfortune",
        "name": "赏金猎人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/MissFortune.png",
        "tier": 2,
        "rank": 5,
        "winRate": 50.8722,
        "pickRate": 7.408720000000001,
        "banRate": 1.40565
      },
      {
        "key": "twitch",
        "name": "瘟疫之源",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Twitch.png",
        "tier": 2,
        "rank": 6,
        "winRate": 51.3424,
        "pickRate": 4.89814,
        "banRate": 7.906009999999999
      },
      {
        "key": "smolder",
        "name": "炽炎雏龙",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Smolder.png",
        "tier": 2,
        "rank": 7,
        "winRate": 51.15769999999999,
        "pickRate": 5.51582,
        "banRate": 1.8202800000000001
      },
      {
        "key": "velkoz",
        "name": "虚空之眼",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Velkoz.png",
        "tier": 2,
        "rank": 8,
        "winRate": 53.8181,
        "pickRate": 0.955311,
        "banRate": 2.3715699999999997
      },
      {
        "key": "kogmaw",
        "name": "深渊巨口",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/KogMaw.png",
        "tier": 2,
        "rank": 9,
        "winRate": 52.4741,
        "pickRate": 2.33461,
        "banRate": 0.8186570000000001
      },
      {
        "key": "swain",
        "name": "诺克萨斯统领",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Swain.png",
        "tier": 2,
        "rank": 10,
        "winRate": 53.289500000000004,
        "pickRate": 1.0477999999999998,
        "banRate": 2.1445499999999997
      },
      {
        "key": "zeri",
        "name": "祖安花火",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Zeri.png",
        "tier": 2,
        "rank": 11,
        "winRate": 51.0185,
        "pickRate": 4.64846,
        "banRate": 1.0994
      },
      {
        "key": "yunara",
        "name": "不破之誓",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Yunara.png",
        "tier": 2,
        "rank": 12,
        "winRate": 49.5543,
        "pickRate": 10.724400000000001,
        "banRate": 5.8163
      },
      {
        "key": "corki",
        "name": "英勇投弹手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Corki.png",
        "tier": 3,
        "rank": 13,
        "winRate": 50.51989999999999,
        "pickRate": 5.70407,
        "banRate": 1.13896
      },
      {
        "key": "karthus",
        "name": "死亡颂唱者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Karthus.png",
        "tier": 3,
        "rank": 14,
        "winRate": 54.0775,
        "pickRate": 0.566627,
        "banRate": 0.8415360000000001
      },
      {
        "key": "hwei",
        "name": "异画师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Hwei.png",
        "tier": 3,
        "rank": 15,
        "winRate": 53.3166,
        "pickRate": 0.842819,
        "banRate": 2.14293
      },
      {
        "key": "sivir",
        "name": "战争女神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Sivir.png",
        "tier": 3,
        "rank": 16,
        "winRate": 50.6267,
        "pickRate": 4.502330000000001,
        "banRate": 1.8627
      },
      {
        "key": "yasuo",
        "name": "疾风剑豪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Yasuo.png",
        "tier": 3,
        "rank": 17,
        "winRate": 51.403600000000004,
        "pickRate": 1.8619900000000003,
        "banRate": 25.0216
      },
      {
        "key": "katarina",
        "name": "不祥之刃",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Katarina.png",
        "tier": 3,
        "rank": 18,
        "winRate": 52.8972,
        "pickRate": 0.810549,
        "banRate": 12.232700000000001
      },
      {
        "key": "veigar",
        "name": "邪恶小法师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Veigar.png",
        "tier": 3,
        "rank": 19,
        "winRate": 52.7625,
        "pickRate": 0.947433,
        "banRate": 0.877519
      },
      {
        "key": "ziggs",
        "name": "爆破鬼才",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Ziggs.png",
        "tier": 3,
        "rank": 20,
        "winRate": 51.4197,
        "pickRate": 2.2837799999999997,
        "banRate": 0.783441
      },
      {
        "key": "ashe",
        "name": "寒冰射手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Ashe.png",
        "tier": 3,
        "rank": 21,
        "winRate": 49.7607,
        "pickRate": 5.92049,
        "banRate": 1.6840899999999999
      },
      {
        "key": "aphelios",
        "name": "残月之肃",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Aphelios.png",
        "tier": 3,
        "rank": 22,
        "winRate": 49.8068,
        "pickRate": 5.74512,
        "banRate": 2.71266
      },
      {
        "key": "aurelionsol",
        "name": "铸星龙王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/AurelionSol.png",
        "tier": 3,
        "rank": 23,
        "winRate": 53.2231,
        "pickRate": 0.636925,
        "banRate": 0.591496
      },
      {
        "key": "caitlyn",
        "name": "皮城女警",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Caitlyn.png",
        "tier": 3,
        "rank": 24,
        "winRate": 48.4033,
        "pickRate": 10.8126,
        "banRate": 19.3459
      },
      {
        "key": "tristana",
        "name": "麦林炮手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Tristana.png",
        "tier": 3,
        "rank": 25,
        "winRate": 49.7893,
        "pickRate": 5.14191,
        "banRate": 3.96523
      },
      {
        "key": "viktor",
        "name": "奥术先驱",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Viktor.png",
        "tier": 3,
        "rank": 26,
        "winRate": 51.85340000000001,
        "pickRate": 1.23431,
        "banRate": 8.475050000000001
      },
      {
        "key": "lucian",
        "name": "圣枪游侠",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Lucian.png",
        "tier": 3,
        "rank": 27,
        "winRate": 49.0505,
        "pickRate": 7.87399,
        "banRate": 2.22911
      },
      {
        "key": "draven",
        "name": "荣耀行刑官",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Draven.png",
        "tier": 4,
        "rank": 28,
        "winRate": 49.8363,
        "pickRate": 3.7248099999999997,
        "banRate": 15.165000000000001
      },
      {
        "key": "ezreal",
        "name": "探险家",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Ezreal.png",
        "tier": 4,
        "rank": 29,
        "winRate": 46.9047,
        "pickRate": 19.721700000000002,
        "banRate": 7.161530000000001
      },
      {
        "key": "nilah",
        "name": "不羁之悦",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Nilah.png",
        "tier": 4,
        "rank": 30,
        "winRate": 52.059,
        "pickRate": 0.940009,
        "banRate": 1.7092699999999998
      },
      {
        "key": "samira",
        "name": "沙漠玫瑰",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Samira.png",
        "tier": 4,
        "rank": 31,
        "winRate": 49.9714,
        "pickRate": 3.44551,
        "banRate": 5.162599999999999
      },
      {
        "key": "kalista",
        "name": "复仇之矛",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Kalista.png",
        "tier": 5,
        "rank": 32,
        "winRate": 49.4372,
        "pickRate": 3.81571,
        "banRate": 2.4456100000000003
      },
      {
        "key": "vayne",
        "name": "暗夜猎手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Vayne.png",
        "tier": 5,
        "rank": 33,
        "winRate": 49.3566,
        "pickRate": 3.55551,
        "banRate": 3.66645
      },
      {
        "key": "mel",
        "name": "流光镜影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Mel.png",
        "tier": 5,
        "rank": 34,
        "winRate": 51.3205,
        "pickRate": 0.935085,
        "banRate": 5.0563400000000005
      },
      {
        "key": "varus",
        "name": "惩戒之箭",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Varus.png",
        "tier": 5,
        "rank": 35,
        "winRate": 49.5128,
        "pickRate": 3.0788699999999998,
        "banRate": 0.7402
      },
      {
        "key": "xerath",
        "name": "远古巫灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Xerath.png",
        "tier": 5,
        "rank": 36,
        "winRate": 51.352,
        "pickRate": 0.5967,
        "banRate": 7.31193
      },
      {
        "key": "syndra",
        "name": "暗黑元首",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Syndra.png",
        "tier": 5,
        "rank": 37,
        "winRate": 50.208600000000004,
        "pickRate": 0.708056,
        "banRate": 7.53023
      }
    ],
    "support": [
      {
        "key": "thresh",
        "name": "魂锁典狱长",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Thresh.png",
        "tier": 1,
        "rank": 1,
        "winRate": 50.929,
        "pickRate": 13.0352,
        "banRate": 11.8263
      },
      {
        "key": "nami",
        "name": "唤潮鲛姬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Nami.png",
        "tier": 1,
        "rank": 2,
        "winRate": 51.1324,
        "pickRate": 10.1761,
        "banRate": 1.25668
      },
      {
        "key": "leona",
        "name": "曙光女神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Leona.png",
        "tier": 1,
        "rank": 3,
        "winRate": 51.4092,
        "pickRate": 8.24919,
        "banRate": 10.245899999999999
      },
      {
        "key": "blitzcrank",
        "name": "蒸汽机器人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Blitzcrank.png",
        "tier": 1,
        "rank": 4,
        "winRate": 51.166999999999994,
        "pickRate": 7.5959,
        "banRate": 16.432299999999998
      },
      {
        "key": "alistar",
        "name": "牛头酋长",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Alistar.png",
        "tier": 1,
        "rank": 5,
        "winRate": 51.385099999999994,
        "pickRate": 6.962949999999999,
        "banRate": 2.91483
      },
      {
        "key": "senna",
        "name": "涤魂圣枪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Senna.png",
        "tier": 2,
        "rank": 6,
        "winRate": 51.4374,
        "pickRate": 5.79646,
        "banRate": 1.3538400000000002
      },
      {
        "key": "sona",
        "name": "琴瑟仙女",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Sona.png",
        "tier": 2,
        "rank": 7,
        "winRate": 51.8003,
        "pickRate": 4.50533,
        "banRate": 0.264203
      },
      {
        "key": "lulu",
        "name": "仙灵女巫",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Lulu.png",
        "tier": 2,
        "rank": 8,
        "winRate": 49.6821,
        "pickRate": 12.126199999999999,
        "banRate": 16.440099999999997
      },
      {
        "key": "braum",
        "name": "弗雷尔卓德之心",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Braum.png",
        "tier": 2,
        "rank": 9,
        "winRate": 51.50320000000001,
        "pickRate": 4.8713,
        "banRate": 6.11663
      },
      {
        "key": "seraphine",
        "name": "星籁歌姬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Seraphine.png",
        "tier": 2,
        "rank": 10,
        "winRate": 50.6247,
        "pickRate": 6.97996,
        "banRate": 4.80955
      },
      {
        "key": "rell",
        "name": "镕铁少女",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Rell.png",
        "tier": 2,
        "rank": 11,
        "winRate": 51.6918,
        "pickRate": 3.90367,
        "banRate": 1.39872
      },
      {
        "key": "rakan",
        "name": "幻翎",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Rakan.png",
        "tier": 2,
        "rank": 12,
        "winRate": 51.21019999999999,
        "pickRate": 4.93117,
        "banRate": 0.42651800000000006
      },
      {
        "key": "nautilus",
        "name": "深海泰坦",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Nautilus.png",
        "tier": 2,
        "rank": 13,
        "winRate": 49.4232,
        "pickRate": 11.0268,
        "banRate": 16.950499999999998
      },
      {
        "key": "soraka",
        "name": "众星之子",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Soraka.png",
        "tier": 2,
        "rank": 14,
        "winRate": 51.101200000000006,
        "pickRate": 4.35771,
        "banRate": 2.10214
      },
      {
        "key": "janna",
        "name": "风暴之怒",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Janna.png",
        "tier": 2,
        "rank": 15,
        "winRate": 51.120200000000004,
        "pickRate": 4.193709999999999,
        "banRate": 1.08802
      },
      {
        "key": "milio",
        "name": "明烛",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Milio.png",
        "tier": 2,
        "rank": 16,
        "winRate": 50.3154,
        "pickRate": 5.92124,
        "banRate": 4.13332
      },
      {
        "key": "zilean",
        "name": "时光守护者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Zilean.png",
        "tier": 2,
        "rank": 17,
        "winRate": 51.63870000000001,
        "pickRate": 2.89535,
        "banRate": 1.8130600000000001
      },
      {
        "key": "velkoz",
        "name": "虚空之眼",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Velkoz.png",
        "tier": 3,
        "rank": 18,
        "winRate": 50.7321,
        "pickRate": 3.2933200000000005,
        "banRate": 2.48728
      },
      {
        "key": "pyke",
        "name": "血港鬼影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Pyke.png",
        "tier": 3,
        "rank": 19,
        "winRate": 49.4424,
        "pickRate": 5.59169,
        "banRate": 24.6706
      },
      {
        "key": "lux",
        "name": "光辉女郎",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Lux.png",
        "tier": 3,
        "rank": 20,
        "winRate": 49.0529,
        "pickRate": 6.051,
        "banRate": 3.91201
      },
      {
        "key": "karma",
        "name": "天启者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Karma.png",
        "tier": 3,
        "rank": 21,
        "winRate": 48.4976,
        "pickRate": 8.2311,
        "banRate": 3.53869
      },
      {
        "key": "bard",
        "name": "星界游神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Bard.png",
        "tier": 3,
        "rank": 22,
        "winRate": 49.505500000000005,
        "pickRate": 4.60107,
        "banRate": 1.8276299999999999
      },
      {
        "key": "zyra",
        "name": "荆棘之兴",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Zyra.png",
        "tier": 3,
        "rank": 23,
        "winRate": 50.4038,
        "pickRate": 2.69206,
        "banRate": 5.05122
      },
      {
        "key": "morgana",
        "name": "堕落天使",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Morgana.png",
        "tier": 3,
        "rank": 24,
        "winRate": 49.5786,
        "pickRate": 3.9162500000000002,
        "banRate": 16.9879
      },
      {
        "key": "galio",
        "name": "正义巨像",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Galio.png",
        "tier": 3,
        "rank": 25,
        "winRate": 51.79129999999999,
        "pickRate": 1.20082,
        "banRate": 2.50335
      },
      {
        "key": "maokai",
        "name": "扭曲树精",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Maokai.png",
        "tier": 3,
        "rank": 26,
        "winRate": 51.150099999999995,
        "pickRate": 1.7757599999999998,
        "banRate": 0.19984
      },
      {
        "key": "taric",
        "name": "瓦洛兰之盾",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Taric.png",
        "tier": 3,
        "rank": 27,
        "winRate": 51.9863,
        "pickRate": 1.11028,
        "banRate": 0.20382999999999998
      },
      {
        "key": "poppy",
        "name": "圣锤之毅",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Poppy.png",
        "tier": 3,
        "rank": 28,
        "winRate": 50.8567,
        "pickRate": 1.8037100000000001,
        "banRate": 3.3429100000000003
      },
      {
        "key": "amumu",
        "name": "殇之木乃伊",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Amumu.png",
        "tier": 3,
        "rank": 29,
        "winRate": 52.1192,
        "pickRate": 0.66688,
        "banRate": 0.860993
      },
      {
        "key": "yuumi",
        "name": "魔法猫咪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Yuumi.png",
        "tier": 3,
        "rank": 30,
        "winRate": 48.186,
        "pickRate": 5.541370000000001,
        "banRate": 8.73336
      },
      {
        "key": "renata",
        "name": "炼金男爵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Renata.png",
        "tier": 3,
        "rank": 31,
        "winRate": 49.9754,
        "pickRate": 2.04902,
        "banRate": 0.513369
      },
      {
        "key": "tahmkench",
        "name": "河流之王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/TahmKench.png",
        "tier": 3,
        "rank": 32,
        "winRate": 49.6411,
        "pickRate": 2.10928,
        "banRate": 2.0794799999999998
      },
      {
        "key": "brand",
        "name": "复仇焰魂",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Brand.png",
        "tier": 3,
        "rank": 33,
        "winRate": 49.477199999999996,
        "pickRate": 2.02743,
        "banRate": 2.45627
      },
      {
        "key": "xerath",
        "name": "远古巫灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Xerath.png",
        "tier": 4,
        "rank": 34,
        "winRate": 48.4557,
        "pickRate": 2.73539,
        "banRate": 7.702380000000001
      },
      {
        "key": "neeko",
        "name": "万花通灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Neeko.png",
        "tier": 4,
        "rank": 35,
        "winRate": 48.861,
        "pickRate": 2.30092,
        "banRate": 0.885222
      },
      {
        "key": "elise",
        "name": "蜘蛛女皇",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Elise.png",
        "tier": 4,
        "rank": 36,
        "winRate": 50.7483,
        "pickRate": 0.736768,
        "banRate": 1.94398
      },
      {
        "key": "swain",
        "name": "诺克萨斯统领",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Swain.png",
        "tier": 4,
        "rank": 37,
        "winRate": 48.0055,
        "pickRate": 2.84403,
        "banRate": 2.2476800000000003
      },
      {
        "key": "pantheon",
        "name": "不屈之枪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Pantheon.png",
        "tier": 4,
        "rank": 38,
        "winRate": 47.5561,
        "pickRate": 3.33464,
        "banRate": 3.3942300000000003
      },
      {
        "key": "hwei",
        "name": "异画师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Hwei.png",
        "tier": 4,
        "rank": 39,
        "winRate": 50.19519999999999,
        "pickRate": 0.6166389999999999,
        "banRate": 2.11702
      },
      {
        "key": "shen",
        "name": "暮光之眼",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Shen.png",
        "tier": 5,
        "rank": 40,
        "winRate": 49.2415,
        "pickRate": 0.6552330000000001,
        "banRate": 0.650511
      },
      {
        "key": "sylas",
        "name": "解脱者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Sylas.png",
        "tier": 5,
        "rank": 41,
        "winRate": 47.3459,
        "pickRate": 1.1776,
        "banRate": 16.267
      },
      {
        "key": "zoe",
        "name": "暮光星灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Zoe.png",
        "tier": 5,
        "rank": 42,
        "winRate": 48.0003,
        "pickRate": 0.9611059999999999,
        "banRate": 3.7641599999999995
      },
      {
        "key": "leblanc",
        "name": "诡术妖姬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Leblanc.png",
        "tier": 5,
        "rank": 43,
        "winRate": 48.0634,
        "pickRate": 0.7297790000000001,
        "banRate": 17.2638
      },
      {
        "key": "shaco",
        "name": "恶魔小丑",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Shaco.png",
        "tier": 5,
        "rank": 44,
        "winRate": 47.321400000000004,
        "pickRate": 1.08714,
        "banRate": 17.2727
      },
      {
        "key": "camille",
        "name": "青钢影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Camille.png",
        "tier": 5,
        "rank": 45,
        "winRate": 46.5871,
        "pickRate": 1.2684600000000001,
        "banRate": 1.7105100000000002
      },
      {
        "key": "ashe",
        "name": "寒冰射手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Ashe.png",
        "tier": 5,
        "rank": 46,
        "winRate": 44.8112,
        "pickRate": 0.8021510000000001,
        "banRate": 1.5850099999999998
      }
    ]
  }
};
