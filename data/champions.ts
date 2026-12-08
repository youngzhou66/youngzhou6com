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
  "updatedAt": "2026-12-08T02:03:39.290Z",
  "positions": {
    "top": [
      {
        "key": "malphite",
        "name": "熔岩巨兽",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Malphite.png",
        "tier": 1,
        "rank": 1,
        "winRate": 51.387899999999995,
        "pickRate": 6.8918800000000005,
        "banRate": 17.826700000000002
      },
      {
        "key": "darius",
        "name": "诺克萨斯之手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Darius.png",
        "tier": 1,
        "rank": 2,
        "winRate": 50.9324,
        "pickRate": 7.22173,
        "banRate": 15.169099999999998
      },
      {
        "key": "garen",
        "name": "德玛西亚之力",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Garen.png",
        "tier": 1,
        "rank": 3,
        "winRate": 50.7551,
        "pickRate": 7.06824,
        "banRate": 4.64709
      },
      {
        "key": "ornn",
        "name": "山隐之焰",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Ornn.png",
        "tier": 2,
        "rank": 4,
        "winRate": 51.4077,
        "pickRate": 3.8085099999999996,
        "banRate": 0.5549550000000001
      },
      {
        "key": "camille",
        "name": "青钢影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Camille.png",
        "tier": 2,
        "rank": 5,
        "winRate": 50.9209,
        "pickRate": 4.78689,
        "banRate": 1.83525
      },
      {
        "key": "gangplank",
        "name": "海洋之灾",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Gangplank.png",
        "tier": 2,
        "rank": 6,
        "winRate": 50.7287,
        "pickRate": 4.9996100000000006,
        "banRate": 9.26103
      },
      {
        "key": "kayle",
        "name": "正义天使",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Kayle.png",
        "tier": 2,
        "rank": 7,
        "winRate": 51.842299999999994,
        "pickRate": 2.74966,
        "banRate": 1.85378
      },
      {
        "key": "sett",
        "name": "腕豪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Sett.png",
        "tier": 2,
        "rank": 8,
        "winRate": 50.450799999999994,
        "pickRate": 5.412100000000001,
        "banRate": 2.66277
      },
      {
        "key": "aatrox",
        "name": "暗裔剑魔",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Aatrox.png",
        "tier": 2,
        "rank": 9,
        "winRate": 49.9837,
        "pickRate": 6.353630000000001,
        "banRate": 6.87007
      },
      {
        "key": "fiora",
        "name": "无双剑姬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Fiora.png",
        "tier": 2,
        "rank": 10,
        "winRate": 50.7362,
        "pickRate": 4.305210000000001,
        "banRate": 6.321250000000001
      },
      {
        "key": "mordekaiser",
        "name": "铁铠冥魂",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Mordekaiser.png",
        "tier": 2,
        "rank": 11,
        "winRate": 50.378699999999995,
        "pickRate": 4.97809,
        "banRate": 7.89145
      },
      {
        "key": "irelia",
        "name": "刀锋舞者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Irelia.png",
        "tier": 2,
        "rank": 12,
        "winRate": 50.4001,
        "pickRate": 4.51125,
        "banRate": 14.0111
      },
      {
        "key": "teemo",
        "name": "迅捷斥候",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Teemo.png",
        "tier": 2,
        "rank": 13,
        "winRate": 50.7921,
        "pickRate": 3.6865799999999997,
        "banRate": 6.58151
      },
      {
        "key": "shen",
        "name": "暮光之眼",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Shen.png",
        "tier": 2,
        "rank": 14,
        "winRate": 51.0039,
        "pickRate": 3.3098099999999997,
        "banRate": 0.680192
      },
      {
        "key": "zaahen",
        "name": "不落魔锋",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Zaahen.png",
        "tier": 2,
        "rank": 15,
        "winRate": 50.7584,
        "pickRate": 3.74074,
        "banRate": 1.4154
      },
      {
        "key": "singed",
        "name": "炼金术士",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Singed.png",
        "tier": 3,
        "rank": 16,
        "winRate": 51.6602,
        "pickRate": 2.2050199999999998,
        "banRate": 0.722305
      },
      {
        "key": "yone",
        "name": "封魔剑魂",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Yone.png",
        "tier": 3,
        "rank": 17,
        "winRate": 49.1569,
        "pickRate": 7.11792,
        "banRate": 13.2497
      },
      {
        "key": "sion",
        "name": "亡灵战神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Sion.png",
        "tier": 3,
        "rank": 18,
        "winRate": 50.613,
        "pickRate": 3.6755999999999998,
        "banRate": 0.928468
      },
      {
        "key": "renekton",
        "name": "荒漠屠夫",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Renekton.png",
        "tier": 3,
        "rank": 19,
        "winRate": 49.6026,
        "pickRate": 6.10236,
        "banRate": 4.60647
      },
      {
        "key": "olaf",
        "name": "狂战士",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Olaf.png",
        "tier": 3,
        "rank": 20,
        "winRate": 50.5212,
        "pickRate": 3.34479,
        "banRate": 4.00291
      },
      {
        "key": "jax",
        "name": "武器大师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Jax.png",
        "tier": 3,
        "rank": 21,
        "winRate": 49.1463,
        "pickRate": 6.595420000000001,
        "banRate": 10.1645
      },
      {
        "key": "pantheon",
        "name": "不屈之枪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Pantheon.png",
        "tier": 3,
        "rank": 22,
        "winRate": 50.410999999999994,
        "pickRate": 3.3339399999999997,
        "banRate": 3.2793900000000002
      },
      {
        "key": "kled",
        "name": "暴怒骑士",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Kled.png",
        "tier": 3,
        "rank": 23,
        "winRate": 51.572399999999995,
        "pickRate": 1.7427499999999998,
        "banRate": 0.960251
      },
      {
        "key": "chogath",
        "name": "虚空恐惧",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Chogath.png",
        "tier": 3,
        "rank": 24,
        "winRate": 50.4576,
        "pickRate": 2.80645,
        "banRate": 7.282360000000001
      },
      {
        "key": "drmundo",
        "name": "祖安狂人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/DrMundo.png",
        "tier": 3,
        "rank": 25,
        "winRate": 50.176,
        "pickRate": 3.5004500000000003,
        "banRate": 2.45445
      },
      {
        "key": "nasus",
        "name": "沙漠死神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Nasus.png",
        "tier": 3,
        "rank": 26,
        "winRate": 50.2436,
        "pickRate": 3.05702,
        "banRate": 7.20481
      },
      {
        "key": "tryndamere",
        "name": "蛮族之王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Tryndamere.png",
        "tier": 3,
        "rank": 27,
        "winRate": 50.3972,
        "pickRate": 2.78745,
        "banRate": 2.64478
      },
      {
        "key": "warwick",
        "name": "祖安怒兽",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Warwick.png",
        "tier": 3,
        "rank": 28,
        "winRate": 51.566,
        "pickRate": 1.41049,
        "banRate": 1.53911
      },
      {
        "key": "gwen",
        "name": "灵罗娃娃",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Gwen.png",
        "tier": 4,
        "rank": 29,
        "winRate": 49.9938,
        "pickRate": 3.00949,
        "banRate": 3.6029199999999997
      },
      {
        "key": "akali",
        "name": "离群之刺",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Akali.png",
        "tier": 4,
        "rank": 30,
        "winRate": 49.3267,
        "pickRate": 3.49777,
        "banRate": 19.1369
      },
      {
        "key": "urgot",
        "name": "无畏战车",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Urgot.png",
        "tier": 4,
        "rank": 31,
        "winRate": 50.6029,
        "pickRate": 2.15913,
        "banRate": 0.764085
      },
      {
        "key": "illaoi",
        "name": "海兽祭司",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Illaoi.png",
        "tier": 4,
        "rank": 32,
        "winRate": 50.2239,
        "pickRate": 2.50529,
        "banRate": 5.56595
      },
      {
        "key": "gnar",
        "name": "迷失之牙",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Gnar.png",
        "tier": 4,
        "rank": 33,
        "winRate": 49.1948,
        "pickRate": 4.41168,
        "banRate": 1.5970000000000002
      },
      {
        "key": "volibear",
        "name": "不灭狂雷",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Volibear.png",
        "tier": 4,
        "rank": 34,
        "winRate": 49.0522,
        "pickRate": 3.77592,
        "banRate": 1.89262
      },
      {
        "key": "poppy",
        "name": "圣锤之毅",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Poppy.png",
        "tier": 4,
        "rank": 35,
        "winRate": 51.3474,
        "pickRate": 1.05866,
        "banRate": 3.30747
      },
      {
        "key": "gragas",
        "name": "酒桶",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Gragas.png",
        "tier": 4,
        "rank": 36,
        "winRate": 49.8375,
        "pickRate": 2.4525,
        "banRate": 0.7940769999999999
      },
      {
        "key": "riven",
        "name": "放逐之刃",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Riven.png",
        "tier": 4,
        "rank": 37,
        "winRate": 49.4846,
        "pickRate": 2.63509,
        "banRate": 1.54335
      },
      {
        "key": "kennen",
        "name": "狂暴之心",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Kennen.png",
        "tier": 4,
        "rank": 38,
        "winRate": 50.088,
        "pickRate": 1.9055300000000002,
        "banRate": 1.3681
      },
      {
        "key": "anivia",
        "name": "冰晶凤凰",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Anivia.png",
        "tier": 4,
        "rank": 39,
        "winRate": 51.890899999999995,
        "pickRate": 0.689811,
        "banRate": 2.25684
      },
      {
        "key": "zed",
        "name": "影流之主",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Zed.png",
        "tier": 4,
        "rank": 40,
        "winRate": 51.0026,
        "pickRate": 0.809807,
        "banRate": 25.0195
      },
      {
        "key": "tahmkench",
        "name": "河流之王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/TahmKench.png",
        "tier": 4,
        "rank": 41,
        "winRate": 50.1628,
        "pickRate": 1.7397699999999998,
        "banRate": 2.13656
      },
      {
        "key": "jayce",
        "name": "未来守护者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Jayce.png",
        "tier": 4,
        "rank": 42,
        "winRate": 47.8108,
        "pickRate": 5.54141,
        "banRate": 8.48833
      },
      {
        "key": "yasuo",
        "name": "疾风剑豪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Yasuo.png",
        "tier": 4,
        "rank": 43,
        "winRate": 48.4778,
        "pickRate": 3.03257,
        "banRate": 25.8399
      },
      {
        "key": "ambessa",
        "name": "铁血狼母",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Ambessa.png",
        "tier": 4,
        "rank": 44,
        "winRate": 48.4018,
        "pickRate": 4.227729999999999,
        "banRate": 4.810289999999999
      },
      {
        "key": "quinn",
        "name": "德玛西亚之翼",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Quinn.png",
        "tier": 4,
        "rank": 45,
        "winRate": 51.075,
        "pickRate": 0.969981,
        "banRate": 0.8493149999999999
      },
      {
        "key": "yorick",
        "name": "牧魂人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Yorick.png",
        "tier": 4,
        "rank": 46,
        "winRate": 48.8692,
        "pickRate": 2.78163,
        "banRate": 5.56377
      },
      {
        "key": "lissandra",
        "name": "冰霜女巫",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Lissandra.png",
        "tier": 4,
        "rank": 47,
        "winRate": 51.7926,
        "pickRate": 0.531516,
        "banRate": 4.2293400000000005
      },
      {
        "key": "monkeyking",
        "name": "齐天大圣",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/MonkeyKing.png",
        "tier": 5,
        "rank": 48,
        "winRate": 50.436,
        "pickRate": 0.883292,
        "banRate": 6.1825600000000005
      },
      {
        "key": "sylas",
        "name": "解脱者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Sylas.png",
        "tier": 5,
        "rank": 49,
        "winRate": 49.3674,
        "pickRate": 1.16886,
        "banRate": 16.6664
      },
      {
        "key": "heimerdinger",
        "name": "大发明家",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Heimerdinger.png",
        "tier": 5,
        "rank": 50,
        "winRate": 49.6289,
        "pickRate": 1.15367,
        "banRate": 2.0846400000000003
      },
      {
        "key": "vladimir",
        "name": "猩红收割者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Vladimir.png",
        "tier": 5,
        "rank": 51,
        "winRate": 49.405300000000004,
        "pickRate": 1.19604,
        "banRate": 6.54864
      },
      {
        "key": "aurora",
        "name": "双界灵兔",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Aurora.png",
        "tier": 5,
        "rank": 52,
        "winRate": 50.4841,
        "pickRate": 0.6819740000000001,
        "banRate": 1.3667500000000001
      },
      {
        "key": "trundle",
        "name": "巨魔之王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Trundle.png",
        "tier": 5,
        "rank": 53,
        "winRate": 48.7594,
        "pickRate": 1.64849,
        "banRate": 0.448654
      },
      {
        "key": "ksante",
        "name": "纳祖芒荣耀",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/KSante.png",
        "tier": 5,
        "rank": 54,
        "winRate": 46.8771,
        "pickRate": 4.33278,
        "banRate": 2.8895299999999997
      },
      {
        "key": "swain",
        "name": "诺克萨斯统领",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Swain.png",
        "tier": 5,
        "rank": 55,
        "winRate": 50.218399999999995,
        "pickRate": 0.577625,
        "banRate": 2.20269
      },
      {
        "key": "vayne",
        "name": "暗夜猎手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Vayne.png",
        "tier": 5,
        "rank": 56,
        "winRate": 48.182,
        "pickRate": 1.63421,
        "banRate": 3.6789500000000004
      },
      {
        "key": "maokai",
        "name": "扭曲树精",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Maokai.png",
        "tier": 5,
        "rank": 57,
        "winRate": 50.1205,
        "pickRate": 0.568151,
        "banRate": 0.188112
      },
      {
        "key": "ryze",
        "name": "符文法师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Ryze.png",
        "tier": 5,
        "rank": 58,
        "winRate": 49.713499999999996,
        "pickRate": 0.529342,
        "banRate": 0.28686900000000004
      },
      {
        "key": "malzahar",
        "name": "虚空先知",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Malzahar.png",
        "tier": 5,
        "rank": 59,
        "winRate": 49.2757,
        "pickRate": 0.507683,
        "banRate": 8.35241
      },
      {
        "key": "rumble",
        "name": "机械公敌",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Rumble.png",
        "tier": 5,
        "rank": 60,
        "winRate": 47.4282,
        "pickRate": 1.51526,
        "banRate": 0.539317
      },
      {
        "key": "udyr",
        "name": "兽灵行者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Udyr.png",
        "tier": 5,
        "rank": 61,
        "winRate": 47.840199999999996,
        "pickRate": 0.50575,
        "banRate": 0.9186770000000001
      }
    ],
    "jungle": [
      {
        "key": "monkeyking",
        "name": "齐天大圣",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/MonkeyKing.png",
        "tier": 1,
        "rank": 1,
        "winRate": 51.748099999999994,
        "pickRate": 6.84034,
        "banRate": 6.29666
      },
      {
        "key": "lillia",
        "name": "含羞蓓蕾",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Lillia.png",
        "tier": 1,
        "rank": 2,
        "winRate": 51.8289,
        "pickRate": 4.89987,
        "banRate": 5.67687
      },
      {
        "key": "chogath",
        "name": "虚空恐惧",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Chogath.png",
        "tier": 1,
        "rank": 3,
        "winRate": 51.658,
        "pickRate": 4.90425,
        "banRate": 7.29411
      },
      {
        "key": "sion",
        "name": "亡灵战神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Sion.png",
        "tier": 1,
        "rank": 4,
        "winRate": 54.0721,
        "pickRate": 1.53476,
        "banRate": 0.905243
      },
      {
        "key": "jarvaniv",
        "name": "德玛西亚皇子",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/JarvanIV.png",
        "tier": 1,
        "rank": 5,
        "winRate": 50.349,
        "pickRate": 7.911849999999999,
        "banRate": 2.01377
      },
      {
        "key": "viego",
        "name": "破败之王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Viego.png",
        "tier": 1,
        "rank": 6,
        "winRate": 50.0255,
        "pickRate": 8.49294,
        "banRate": 6.556380000000001
      },
      {
        "key": "briar",
        "name": "狂厄蔷薇",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Briar.png",
        "tier": 1,
        "rank": 7,
        "winRate": 51.5366,
        "pickRate": 4.06996,
        "banRate": 8.34763
      },
      {
        "key": "leesin",
        "name": "盲僧",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/LeeSin.png",
        "tier": 1,
        "rank": 8,
        "winRate": 48.4483,
        "pickRate": 12.9166,
        "banRate": 15.709500000000002
      },
      {
        "key": "ekko",
        "name": "时间刺客",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Ekko.png",
        "tier": 2,
        "rank": 9,
        "winRate": 50.687400000000004,
        "pickRate": 4.42824,
        "banRate": 4.844790000000001
      },
      {
        "key": "shyvana",
        "name": "龙血武姬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Shyvana.png",
        "tier": 2,
        "rank": 10,
        "winRate": 51.1571,
        "pickRate": 3.6619400000000004,
        "banRate": 4.184410000000001
      },
      {
        "key": "kayn",
        "name": "影流之镰",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Kayn.png",
        "tier": 2,
        "rank": 11,
        "winRate": 50.0039,
        "pickRate": 6.19745,
        "banRate": 5.14882
      },
      {
        "key": "shaco",
        "name": "恶魔小丑",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Shaco.png",
        "tier": 2,
        "rank": 12,
        "winRate": 50.521300000000004,
        "pickRate": 4.25002,
        "banRate": 18.0171
      },
      {
        "key": "graves",
        "name": "法外狂徒",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Graves.png",
        "tier": 2,
        "rank": 13,
        "winRate": 49.3899,
        "pickRate": 7.533339999999999,
        "banRate": 8.204880000000001
      },
      {
        "key": "naafiri",
        "name": "百裂冥犬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Naafiri.png",
        "tier": 2,
        "rank": 14,
        "winRate": 50.2749,
        "pickRate": 4.7623,
        "banRate": 11.763
      },
      {
        "key": "talon",
        "name": "刀锋之影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Talon.png",
        "tier": 2,
        "rank": 15,
        "winRate": 50.09630000000001,
        "pickRate": 5.11494,
        "banRate": 8.985750000000001
      },
      {
        "key": "belveth",
        "name": "虚空女皇",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Belveth.png",
        "tier": 2,
        "rank": 16,
        "winRate": 51.411300000000004,
        "pickRate": 2.77251,
        "banRate": 4.25744
      },
      {
        "key": "sylas",
        "name": "解脱者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Sylas.png",
        "tier": 2,
        "rank": 17,
        "winRate": 49.3652,
        "pickRate": 5.9412199999999995,
        "banRate": 16.8513
      },
      {
        "key": "warwick",
        "name": "祖安怒兽",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Warwick.png",
        "tier": 2,
        "rank": 18,
        "winRate": 51.2691,
        "pickRate": 2.75297,
        "banRate": 1.5534700000000001
      },
      {
        "key": "elise",
        "name": "蜘蛛女皇",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Elise.png",
        "tier": 2,
        "rank": 19,
        "winRate": 51.197700000000005,
        "pickRate": 2.83256,
        "banRate": 2.02233
      },
      {
        "key": "zyra",
        "name": "荆棘之兴",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Zyra.png",
        "tier": 2,
        "rank": 20,
        "winRate": 51.7018,
        "pickRate": 1.9847799999999998,
        "banRate": 5.17457
      },
      {
        "key": "masteryi",
        "name": "无极剑圣",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/MasterYi.png",
        "tier": 2,
        "rank": 21,
        "winRate": 49.628,
        "pickRate": 5.0290799999999996,
        "banRate": 14.607999999999999
      },
      {
        "key": "hecarim",
        "name": "战争之影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Hecarim.png",
        "tier": 2,
        "rank": 22,
        "winRate": 49.6958,
        "pickRate": 5.10197,
        "banRate": 8.82243
      },
      {
        "key": "khazix",
        "name": "虚空掠夺者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Khazix.png",
        "tier": 2,
        "rank": 23,
        "winRate": 49.4598,
        "pickRate": 5.67719,
        "banRate": 3.68249
      },
      {
        "key": "zac",
        "name": "生化魔人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Zac.png",
        "tier": 3,
        "rank": 24,
        "winRate": 51.160000000000004,
        "pickRate": 2.4792,
        "banRate": 1.09473
      },
      {
        "key": "vi",
        "name": "皮城执法官",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Vi.png",
        "tier": 3,
        "rank": 25,
        "winRate": 49.3153,
        "pickRate": 5.381530000000001,
        "banRate": 1.9315700000000002
      },
      {
        "key": "rammus",
        "name": "披甲龙龟",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Rammus.png",
        "tier": 3,
        "rank": 26,
        "winRate": 52.0749,
        "pickRate": 1.36098,
        "banRate": 3.2502299999999997
      },
      {
        "key": "zaahen",
        "name": "不落魔锋",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Zaahen.png",
        "tier": 3,
        "rank": 27,
        "winRate": 51.845600000000005,
        "pickRate": 1.49684,
        "banRate": 1.39196
      },
      {
        "key": "kindred",
        "name": "永猎双子",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Kindred.png",
        "tier": 3,
        "rank": 28,
        "winRate": 50.5836,
        "pickRate": 2.7280100000000003,
        "banRate": 1.8388200000000001
      },
      {
        "key": "evelynn",
        "name": "痛苦之拥",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Evelynn.png",
        "tier": 3,
        "rank": 29,
        "winRate": 50.2247,
        "pickRate": 3.0111499999999998,
        "banRate": 2.63325
      },
      {
        "key": "sejuani",
        "name": "北地之怒",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Sejuani.png",
        "tier": 3,
        "rank": 30,
        "winRate": 50.925399999999996,
        "pickRate": 2.18202,
        "banRate": 0.274661
      },
      {
        "key": "taliyah",
        "name": "岩雀",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Taliyah.png",
        "tier": 3,
        "rank": 31,
        "winRate": 50.2552,
        "pickRate": 2.85477,
        "banRate": 1.97593
      },
      {
        "key": "reksai",
        "name": "虚空遁地兽",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/RekSai.png",
        "tier": 3,
        "rank": 32,
        "winRate": 51.7109,
        "pickRate": 1.44385,
        "banRate": 0.5781149999999999
      },
      {
        "key": "nidalee",
        "name": "狂野女猎手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Nidalee.png",
        "tier": 3,
        "rank": 33,
        "winRate": 50.4961,
        "pickRate": 2.52855,
        "banRate": 2.25128
      },
      {
        "key": "xinzhao",
        "name": "德邦总管",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/XinZhao.png",
        "tier": 3,
        "rank": 34,
        "winRate": 50.279700000000005,
        "pickRate": 2.7526800000000002,
        "banRate": 0.59307
      },
      {
        "key": "darius",
        "name": "诺克萨斯之手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Darius.png",
        "tier": 3,
        "rank": 35,
        "winRate": 51.6086,
        "pickRate": 1.13248,
        "banRate": 15.0432
      },
      {
        "key": "nunu",
        "name": "雪原双子",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Nunu.png",
        "tier": 3,
        "rank": 36,
        "winRate": 50.7118,
        "pickRate": 2.0623099999999996,
        "banRate": 0.56406
      },
      {
        "key": "diana",
        "name": "皎月女神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Diana.png",
        "tier": 4,
        "rank": 37,
        "winRate": 49.4975,
        "pickRate": 3.17656,
        "banRate": 3.38573
      },
      {
        "key": "fiddlesticks",
        "name": "远古恐惧",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Fiddlesticks.png",
        "tier": 4,
        "rank": 38,
        "winRate": 50.6834,
        "pickRate": 1.81022,
        "banRate": 1.1065800000000001
      },
      {
        "key": "nocturne",
        "name": "永恒梦魇",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Nocturne.png",
        "tier": 4,
        "rank": 39,
        "winRate": 48.8831,
        "pickRate": 4.03999,
        "banRate": 8.16282
      },
      {
        "key": "drmundo",
        "name": "祖安狂人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/DrMundo.png",
        "tier": 4,
        "rank": 40,
        "winRate": 51.489700000000006,
        "pickRate": 1.10368,
        "banRate": 2.42326
      },
      {
        "key": "udyr",
        "name": "兽灵行者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Udyr.png",
        "tier": 4,
        "rank": 41,
        "winRate": 50.5635,
        "pickRate": 1.72657,
        "banRate": 0.9423159999999999
      },
      {
        "key": "ivern",
        "name": "翠神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Ivern.png",
        "tier": 4,
        "rank": 42,
        "winRate": 51.6382,
        "pickRate": 1.02974,
        "banRate": 0.318175
      },
      {
        "key": "amumu",
        "name": "殇之木乃伊",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Amumu.png",
        "tier": 4,
        "rank": 43,
        "winRate": 50.37819999999999,
        "pickRate": 1.84921,
        "banRate": 0.9450160000000001
      },
      {
        "key": "gwen",
        "name": "灵罗娃娃",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Gwen.png",
        "tier": 4,
        "rank": 44,
        "winRate": 51.0467,
        "pickRate": 1.07989,
        "banRate": 3.5783
      },
      {
        "key": "skarner",
        "name": "上古领主",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Skarner.png",
        "tier": 4,
        "rank": 45,
        "winRate": 50.834,
        "pickRate": 1.16018,
        "banRate": 0.272304
      },
      {
        "key": "rengar",
        "name": "傲之追猎者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Rengar.png",
        "tier": 4,
        "rank": 46,
        "winRate": 48.0431,
        "pickRate": 4.05157,
        "banRate": 8.00437
      },
      {
        "key": "aatrox",
        "name": "暗裔剑魔",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Aatrox.png",
        "tier": 4,
        "rank": 47,
        "winRate": 50.6638,
        "pickRate": 0.9308510000000001,
        "banRate": 6.752149999999999
      },
      {
        "key": "qiyana",
        "name": "元素女皇",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Qiyana.png",
        "tier": 4,
        "rank": 48,
        "winRate": 46.7457,
        "pickRate": 5.28852,
        "banRate": 13.5995
      },
      {
        "key": "maokai",
        "name": "扭曲树精",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Maokai.png",
        "tier": 5,
        "rank": 49,
        "winRate": 51.064,
        "pickRate": 0.546847,
        "banRate": 0.189052
      },
      {
        "key": "trundle",
        "name": "巨魔之王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Trundle.png",
        "tier": 5,
        "rank": 50,
        "winRate": 50.4996,
        "pickRate": 0.694502,
        "banRate": 0.43964700000000007
      },
      {
        "key": "fizz",
        "name": "潮汐海灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Fizz.png",
        "tier": 5,
        "rank": 51,
        "winRate": 50.3473,
        "pickRate": 0.680062,
        "banRate": 6.85455
      },
      {
        "key": "zed",
        "name": "影流之主",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Zed.png",
        "tier": 5,
        "rank": 52,
        "winRate": 46.9343,
        "pickRate": 2.6636900000000003,
        "banRate": 25.397399999999998
      },
      {
        "key": "gragas",
        "name": "酒桶",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Gragas.png",
        "tier": 5,
        "rank": 53,
        "winRate": 50.151500000000006,
        "pickRate": 0.775322,
        "banRate": 0.7751680000000001
      },
      {
        "key": "volibear",
        "name": "不灭狂雷",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Volibear.png",
        "tier": 5,
        "rank": 54,
        "winRate": 49.7206,
        "pickRate": 0.921776,
        "banRate": 1.86294
      },
      {
        "key": "karthus",
        "name": "死亡颂唱者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Karthus.png",
        "tier": 5,
        "rank": 55,
        "winRate": 48.538,
        "pickRate": 1.41489,
        "banRate": 0.969391
      },
      {
        "key": "jax",
        "name": "武器大师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Jax.png",
        "tier": 5,
        "rank": 56,
        "winRate": 49.4637,
        "pickRate": 0.8012659999999999,
        "banRate": 10.027999999999999
      },
      {
        "key": "quinn",
        "name": "德玛西亚之翼",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Quinn.png",
        "tier": 5,
        "rank": 57,
        "winRate": 49.2781,
        "pickRate": 0.86327,
        "banRate": 0.845974
      },
      {
        "key": "jayce",
        "name": "未来守护者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Jayce.png",
        "tier": 5,
        "rank": 58,
        "winRate": 45.376,
        "pickRate": 4.47983,
        "banRate": 8.48253
      },
      {
        "key": "malphite",
        "name": "熔岩巨兽",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Malphite.png",
        "tier": 5,
        "rank": 59,
        "winRate": 47.934599999999996,
        "pickRate": 0.704938,
        "banRate": 17.4268
      },
      {
        "key": "pantheon",
        "name": "不屈之枪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Pantheon.png",
        "tier": 5,
        "rank": 60,
        "winRate": 47.6548,
        "pickRate": 0.920735,
        "banRate": 3.2324100000000002
      },
      {
        "key": "teemo",
        "name": "迅捷斥候",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Teemo.png",
        "tier": 5,
        "rank": 61,
        "winRate": 48.1364,
        "pickRate": 0.531366,
        "banRate": 6.381680000000001
      },
      {
        "key": "ambessa",
        "name": "铁血狼母",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Ambessa.png",
        "tier": 5,
        "rank": 62,
        "winRate": 46.8348,
        "pickRate": 0.775803,
        "banRate": 4.72093
      },
      {
        "key": "locke",
        "name": "灰烬驱魔人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Locke.png",
        "tier": 5,
        "rank": 63,
        "winRate": 45.3977,
        "pickRate": 0.764085,
        "banRate": 23.8745
      }
    ],
    "mid": [
      {
        "key": "ahri",
        "name": "九尾妖狐",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Ahri.png",
        "tier": 1,
        "rank": 1,
        "winRate": 51.3877,
        "pickRate": 11.0389,
        "banRate": 4.21696
      },
      {
        "key": "ekko",
        "name": "时间刺客",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Ekko.png",
        "tier": 1,
        "rank": 2,
        "winRate": 52.172200000000004,
        "pickRate": 5.539750000000001,
        "banRate": 4.84483
      },
      {
        "key": "katarina",
        "name": "不祥之刃",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Katarina.png",
        "tier": 1,
        "rank": 3,
        "winRate": 51.0636,
        "pickRate": 6.0262,
        "banRate": 12.995999999999999
      },
      {
        "key": "twistedfate",
        "name": "卡牌大师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/TwistedFate.png",
        "tier": 1,
        "rank": 4,
        "winRate": 50.7555,
        "pickRate": 6.9066,
        "banRate": 2.58535
      },
      {
        "key": "fizz",
        "name": "潮汐海灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Fizz.png",
        "tier": 2,
        "rank": 5,
        "winRate": 51.2089,
        "pickRate": 4.74356,
        "banRate": 7.12247
      },
      {
        "key": "annie",
        "name": "黑暗之女",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Annie.png",
        "tier": 2,
        "rank": 6,
        "winRate": 52.3214,
        "pickRate": 3.0303199999999997,
        "banRate": 0.924012
      },
      {
        "key": "lissandra",
        "name": "冰霜女巫",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Lissandra.png",
        "tier": 2,
        "rank": 7,
        "winRate": 50.8594,
        "pickRate": 5.3518099999999995,
        "banRate": 4.37457
      },
      {
        "key": "yasuo",
        "name": "疾风剑豪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Yasuo.png",
        "tier": 2,
        "rank": 8,
        "winRate": 49.4154,
        "pickRate": 7.6431700000000005,
        "banRate": 25.8859
      },
      {
        "key": "yone",
        "name": "封魔剑魂",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Yone.png",
        "tier": 2,
        "rank": 9,
        "winRate": 49.8495,
        "pickRate": 6.96165,
        "banRate": 13.248
      },
      {
        "key": "vladimir",
        "name": "猩红收割者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Vladimir.png",
        "tier": 2,
        "rank": 10,
        "winRate": 51.34140000000001,
        "pickRate": 4.06445,
        "banRate": 6.593780000000001
      },
      {
        "key": "zed",
        "name": "影流之主",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Zed.png",
        "tier": 2,
        "rank": 11,
        "winRate": 49.3238,
        "pickRate": 7.689989999999999,
        "banRate": 25.512800000000002
      },
      {
        "key": "xerath",
        "name": "远古巫灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Xerath.png",
        "tier": 2,
        "rank": 12,
        "winRate": 51.275400000000005,
        "pickRate": 3.96641,
        "banRate": 7.4826500000000005
      },
      {
        "key": "viktor",
        "name": "奥术先驱",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Viktor.png",
        "tier": 2,
        "rank": 13,
        "winRate": 49.4172,
        "pickRate": 7.76681,
        "banRate": 8.246459999999999
      },
      {
        "key": "galio",
        "name": "正义巨像",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Galio.png",
        "tier": 2,
        "rank": 14,
        "winRate": 50.6521,
        "pickRate": 4.74616,
        "banRate": 2.67388
      },
      {
        "key": "vex",
        "name": "愁云使者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Vex.png",
        "tier": 2,
        "rank": 15,
        "winRate": 51.822100000000006,
        "pickRate": 2.65981,
        "banRate": 3.84621
      },
      {
        "key": "lux",
        "name": "光辉女郎",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Lux.png",
        "tier": 2,
        "rank": 16,
        "winRate": 50.825900000000004,
        "pickRate": 3.8165299999999998,
        "banRate": 3.8896100000000002
      },
      {
        "key": "akali",
        "name": "离群之刺",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Akali.png",
        "tier": 2,
        "rank": 17,
        "winRate": 48.9416,
        "pickRate": 7.35156,
        "banRate": 19.1575
      },
      {
        "key": "hwei",
        "name": "异画师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Hwei.png",
        "tier": 3,
        "rank": 18,
        "winRate": 50.942699999999995,
        "pickRate": 3.64248,
        "banRate": 2.28049
      },
      {
        "key": "malzahar",
        "name": "虚空先知",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Malzahar.png",
        "tier": 3,
        "rank": 19,
        "winRate": 50.03379999999999,
        "pickRate": 4.63518,
        "banRate": 8.66427
      },
      {
        "key": "leblanc",
        "name": "诡术妖姬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Leblanc.png",
        "tier": 3,
        "rank": 20,
        "winRate": 49.8461,
        "pickRate": 4.67746,
        "banRate": 18.0442
      },
      {
        "key": "diana",
        "name": "皎月女神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Diana.png",
        "tier": 3,
        "rank": 21,
        "winRate": 50.7383,
        "pickRate": 3.35756,
        "banRate": 3.38492
      },
      {
        "key": "syndra",
        "name": "暗黑元首",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Syndra.png",
        "tier": 3,
        "rank": 22,
        "winRate": 48.6115,
        "pickRate": 7.2494000000000005,
        "banRate": 7.3154200000000005
      },
      {
        "key": "sylas",
        "name": "解脱者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Sylas.png",
        "tier": 3,
        "rank": 23,
        "winRate": 48.5288,
        "pickRate": 6.46288,
        "banRate": 16.8485
      },
      {
        "key": "locke",
        "name": "灰烬驱魔人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Locke.png",
        "tier": 3,
        "rank": 24,
        "winRate": 49.1391,
        "pickRate": 5.09911,
        "banRate": 24.5449
      },
      {
        "key": "aurora",
        "name": "双界灵兔",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Aurora.png",
        "tier": 3,
        "rank": 25,
        "winRate": 51.1409,
        "pickRate": 2.60577,
        "banRate": 1.39933
      },
      {
        "key": "zoe",
        "name": "暮光星灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Zoe.png",
        "tier": 3,
        "rank": 26,
        "winRate": 50.507400000000004,
        "pickRate": 3.0433600000000003,
        "banRate": 4.01808
      },
      {
        "key": "kassadin",
        "name": "虚空行者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Kassadin.png",
        "tier": 3,
        "rank": 27,
        "winRate": 50.0533,
        "pickRate": 3.41121,
        "banRate": 2.93042
      },
      {
        "key": "veigar",
        "name": "邪恶小法师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Veigar.png",
        "tier": 3,
        "rank": 28,
        "winRate": 50.266200000000005,
        "pickRate": 3.10202,
        "banRate": 0.890099
      },
      {
        "key": "velkoz",
        "name": "虚空之眼",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Velkoz.png",
        "tier": 4,
        "rank": 29,
        "winRate": 51.7449,
        "pickRate": 1.2494399999999999,
        "banRate": 2.58552
      },
      {
        "key": "aurelionsol",
        "name": "铸星龙王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/AurelionSol.png",
        "tier": 4,
        "rank": 30,
        "winRate": 51.0308,
        "pickRate": 1.72216,
        "banRate": 0.623591
      },
      {
        "key": "akshan",
        "name": "影哨",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Akshan.png",
        "tier": 4,
        "rank": 31,
        "winRate": 50.288,
        "pickRate": 2.30044,
        "banRate": 2.18376
      },
      {
        "key": "talon",
        "name": "刀锋之影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Talon.png",
        "tier": 4,
        "rank": 32,
        "winRate": 50.7996,
        "pickRate": 1.6804400000000002,
        "banRate": 8.94861
      },
      {
        "key": "anivia",
        "name": "冰晶凤凰",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Anivia.png",
        "tier": 4,
        "rank": 33,
        "winRate": 50.383599999999994,
        "pickRate": 2.0835,
        "banRate": 2.30955
      },
      {
        "key": "taliyah",
        "name": "岩雀",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Taliyah.png",
        "tier": 4,
        "rank": 34,
        "winRate": 49.5496,
        "pickRate": 2.4791600000000003,
        "banRate": 1.97472
      },
      {
        "key": "orianna",
        "name": "发条魔灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Orianna.png",
        "tier": 4,
        "rank": 35,
        "winRate": 47.8648,
        "pickRate": 4.51783,
        "banRate": 0.698542
      },
      {
        "key": "irelia",
        "name": "刀锋舞者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Irelia.png",
        "tier": 4,
        "rank": 36,
        "winRate": 48.5477,
        "pickRate": 2.5435499999999998,
        "banRate": 13.9949
      },
      {
        "key": "mel",
        "name": "流光镜影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Mel.png",
        "tier": 4,
        "rank": 37,
        "winRate": 49.2582,
        "pickRate": 1.94215,
        "banRate": 4.96114
      },
      {
        "key": "riven",
        "name": "放逐之刃",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Riven.png",
        "tier": 4,
        "rank": 38,
        "winRate": 52.012499999999996,
        "pickRate": 0.605018,
        "banRate": 1.51567
      },
      {
        "key": "qiyana",
        "name": "元素女皇",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Qiyana.png",
        "tier": 4,
        "rank": 39,
        "winRate": 48.8382,
        "pickRate": 2.00463,
        "banRate": 13.5633
      },
      {
        "key": "swain",
        "name": "诺克萨斯统领",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Swain.png",
        "tier": 4,
        "rank": 40,
        "winRate": 51.533300000000004,
        "pickRate": 0.6875789999999999,
        "banRate": 2.20688
      },
      {
        "key": "pantheon",
        "name": "不屈之枪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Pantheon.png",
        "tier": 4,
        "rank": 41,
        "winRate": 50.5755,
        "pickRate": 0.874398,
        "banRate": 3.2287299999999997
      },
      {
        "key": "naafiri",
        "name": "百裂冥犬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Naafiri.png",
        "tier": 4,
        "rank": 42,
        "winRate": 50.35380000000001,
        "pickRate": 0.866909,
        "banRate": 11.6516
      },
      {
        "key": "azir",
        "name": "沙漠皇帝",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Azir.png",
        "tier": 4,
        "rank": 43,
        "winRate": 48.0341,
        "pickRate": 2.61106,
        "banRate": 0.48433800000000005
      },
      {
        "key": "kayle",
        "name": "正义天使",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Kayle.png",
        "tier": 4,
        "rank": 44,
        "winRate": 51.2686,
        "pickRate": 0.5411250000000001,
        "banRate": 1.79531
      },
      {
        "key": "malphite",
        "name": "熔岩巨兽",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Malphite.png",
        "tier": 4,
        "rank": 45,
        "winRate": 50.0441,
        "pickRate": 0.691855,
        "banRate": 17.5093
      },
      {
        "key": "sion",
        "name": "亡灵战神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Sion.png",
        "tier": 4,
        "rank": 46,
        "winRate": 50.3198,
        "pickRate": 0.697564,
        "banRate": 0.910188
      },
      {
        "key": "ziggs",
        "name": "爆破鬼才",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Ziggs.png",
        "tier": 5,
        "rank": 47,
        "winRate": 50.110200000000006,
        "pickRate": 0.65056,
        "banRate": 0.7828510000000001
      },
      {
        "key": "cassiopeia",
        "name": "魔蛇之拥",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Cassiopeia.png",
        "tier": 5,
        "rank": 48,
        "winRate": 47.7442,
        "pickRate": 1.30614,
        "banRate": 1.25709
      },
      {
        "key": "ryze",
        "name": "符文法师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Ryze.png",
        "tier": 5,
        "rank": 49,
        "winRate": 46.8165,
        "pickRate": 1.7238099999999998,
        "banRate": 0.29657500000000003
      },
      {
        "key": "brand",
        "name": "复仇焰魂",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Brand.png",
        "tier": 5,
        "rank": 50,
        "winRate": 49.4569,
        "pickRate": 0.523146,
        "banRate": 2.3917100000000002
      },
      {
        "key": "ezreal",
        "name": "探险家",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Ezreal.png",
        "tier": 5,
        "rank": 51,
        "winRate": 43.453900000000004,
        "pickRate": 4.27132,
        "banRate": 10.3857
      },
      {
        "key": "tristana",
        "name": "麦林炮手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Tristana.png",
        "tier": 5,
        "rank": 52,
        "winRate": 47.2392,
        "pickRate": 0.565582,
        "banRate": 3.5528700000000004
      },
      {
        "key": "smolder",
        "name": "炽炎雏龙",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Smolder.png",
        "tier": 5,
        "rank": 53,
        "winRate": 45.2845,
        "pickRate": 0.52543,
        "banRate": 1.91101
      }
    ],
    "adc": [
      {
        "key": "xayah",
        "name": "逆羽",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Xayah.png",
        "tier": 1,
        "rank": 1,
        "winRate": 51.446099999999994,
        "pickRate": 9.32019,
        "banRate": 5.36311
      },
      {
        "key": "jhin",
        "name": "戏命师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Jhin.png",
        "tier": 1,
        "rank": 2,
        "winRate": 50.060300000000005,
        "pickRate": 19.6106,
        "banRate": 3.40953
      },
      {
        "key": "kaisa",
        "name": "虚空之女",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Kaisa.png",
        "tier": 1,
        "rank": 3,
        "winRate": 49.6875,
        "pickRate": 21.734,
        "banRate": 5.28234
      },
      {
        "key": "jinx",
        "name": "暴走萝莉",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Jinx.png",
        "tier": 1,
        "rank": 4,
        "winRate": 50.8575,
        "pickRate": 9.74077,
        "banRate": 3.51988
      },
      {
        "key": "kogmaw",
        "name": "深渊巨口",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/KogMaw.png",
        "tier": 2,
        "rank": 5,
        "winRate": 52.471999999999994,
        "pickRate": 2.37079,
        "banRate": 0.8269409999999999
      },
      {
        "key": "missfortune",
        "name": "赏金猎人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/MissFortune.png",
        "tier": 2,
        "rank": 6,
        "winRate": 50.6898,
        "pickRate": 7.2351399999999995,
        "banRate": 1.3492799999999998
      },
      {
        "key": "smolder",
        "name": "炽炎雏龙",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Smolder.png",
        "tier": 2,
        "rank": 7,
        "winRate": 51.005500000000005,
        "pickRate": 5.79565,
        "banRate": 1.97531
      },
      {
        "key": "twitch",
        "name": "瘟疫之源",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Twitch.png",
        "tier": 2,
        "rank": 8,
        "winRate": 51.111,
        "pickRate": 5.21453,
        "banRate": 8.0773
      },
      {
        "key": "velkoz",
        "name": "虚空之眼",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Velkoz.png",
        "tier": 2,
        "rank": 9,
        "winRate": 53.526700000000005,
        "pickRate": 1.02874,
        "banRate": 2.5678
      },
      {
        "key": "zeri",
        "name": "祖安花火",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Zeri.png",
        "tier": 2,
        "rank": 10,
        "winRate": 51.2085,
        "pickRate": 4.86356,
        "banRate": 1.14048
      },
      {
        "key": "swain",
        "name": "诺克萨斯统领",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Swain.png",
        "tier": 3,
        "rank": 11,
        "winRate": 53.06530000000001,
        "pickRate": 1.05805,
        "banRate": 2.2195300000000002
      },
      {
        "key": "yunara",
        "name": "不破之誓",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Yunara.png",
        "tier": 3,
        "rank": 12,
        "winRate": 49.4689,
        "pickRate": 10.3257,
        "banRate": 5.61418
      },
      {
        "key": "corki",
        "name": "英勇投弹手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Corki.png",
        "tier": 3,
        "rank": 13,
        "winRate": 50.411899999999996,
        "pickRate": 5.6666300000000005,
        "banRate": 1.28392
      },
      {
        "key": "sivir",
        "name": "战争女神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Sivir.png",
        "tier": 3,
        "rank": 14,
        "winRate": 50.7786,
        "pickRate": 4.47682,
        "banRate": 1.85944
      },
      {
        "key": "karthus",
        "name": "死亡颂唱者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Karthus.png",
        "tier": 3,
        "rank": 15,
        "winRate": 53.77459999999999,
        "pickRate": 0.623212,
        "banRate": 0.927948
      },
      {
        "key": "aurelionsol",
        "name": "铸星龙王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/AurelionSol.png",
        "tier": 3,
        "rank": 16,
        "winRate": 53.4674,
        "pickRate": 0.6787989999999999,
        "banRate": 0.60945
      },
      {
        "key": "hwei",
        "name": "异画师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Hwei.png",
        "tier": 3,
        "rank": 17,
        "winRate": 52.944,
        "pickRate": 0.929744,
        "banRate": 2.2382
      },
      {
        "key": "yasuo",
        "name": "疾风剑豪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Yasuo.png",
        "tier": 3,
        "rank": 18,
        "winRate": 51.315200000000004,
        "pickRate": 1.95097,
        "banRate": 25.7836
      },
      {
        "key": "aphelios",
        "name": "残月之肃",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Aphelios.png",
        "tier": 4,
        "rank": 19,
        "winRate": 49.7939,
        "pickRate": 5.85086,
        "banRate": 2.65428
      },
      {
        "key": "ashe",
        "name": "寒冰射手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Ashe.png",
        "tier": 4,
        "rank": 20,
        "winRate": 49.791000000000004,
        "pickRate": 5.71209,
        "banRate": 1.58843
      },
      {
        "key": "tristana",
        "name": "麦林炮手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Tristana.png",
        "tier": 4,
        "rank": 21,
        "winRate": 49.9223,
        "pickRate": 5.13849,
        "banRate": 3.67328
      },
      {
        "key": "caitlyn",
        "name": "皮城女警",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Caitlyn.png",
        "tier": 4,
        "rank": 22,
        "winRate": 48.416399999999996,
        "pickRate": 11.109,
        "banRate": 18.9528
      },
      {
        "key": "lucian",
        "name": "圣枪游侠",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Lucian.png",
        "tier": 4,
        "rank": 23,
        "winRate": 49.026399999999995,
        "pickRate": 7.887,
        "banRate": 2.14104
      },
      {
        "key": "ziggs",
        "name": "爆破鬼才",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Ziggs.png",
        "tier": 4,
        "rank": 24,
        "winRate": 50.9808,
        "pickRate": 2.25856,
        "banRate": 0.810049
      },
      {
        "key": "katarina",
        "name": "不祥之刃",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Katarina.png",
        "tier": 4,
        "rank": 25,
        "winRate": 52.2407,
        "pickRate": 0.84635,
        "banRate": 12.7226
      },
      {
        "key": "lux",
        "name": "光辉女郎",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Lux.png",
        "tier": 4,
        "rank": 26,
        "winRate": 52.5112,
        "pickRate": 0.7420559999999999,
        "banRate": 3.7944400000000003
      },
      {
        "key": "veigar",
        "name": "邪恶小法师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Veigar.png",
        "tier": 4,
        "rank": 27,
        "winRate": 52.2435,
        "pickRate": 0.941605,
        "banRate": 0.8746769999999999
      },
      {
        "key": "viktor",
        "name": "奥术先驱",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Viktor.png",
        "tier": 4,
        "rank": 28,
        "winRate": 51.648,
        "pickRate": 1.2443199999999999,
        "banRate": 8.206760000000001
      },
      {
        "key": "draven",
        "name": "荣耀行刑官",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Draven.png",
        "tier": 5,
        "rank": 29,
        "winRate": 49.8884,
        "pickRate": 3.81294,
        "banRate": 15.148800000000001
      },
      {
        "key": "samira",
        "name": "沙漠玫瑰",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Samira.png",
        "tier": 5,
        "rank": 30,
        "winRate": 49.8613,
        "pickRate": 3.5446199999999997,
        "banRate": 5.17667
      },
      {
        "key": "nilah",
        "name": "不羁之悦",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Nilah.png",
        "tier": 5,
        "rank": 31,
        "winRate": 51.831,
        "pickRate": 0.977424,
        "banRate": 1.71488
      },
      {
        "key": "ezreal",
        "name": "探险家",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Ezreal.png",
        "tier": 5,
        "rank": 32,
        "winRate": 46.8014,
        "pickRate": 17.9073,
        "banRate": 10.468399999999999
      },
      {
        "key": "mel",
        "name": "流光镜影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Mel.png",
        "tier": 5,
        "rank": 33,
        "winRate": 51.3451,
        "pickRate": 1.05228,
        "banRate": 4.890499999999999
      },
      {
        "key": "vayne",
        "name": "暗夜猎手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Vayne.png",
        "tier": 5,
        "rank": 34,
        "winRate": 49.3185,
        "pickRate": 3.69939,
        "banRate": 3.6951699999999996
      },
      {
        "key": "kalista",
        "name": "复仇之矛",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Kalista.png",
        "tier": 5,
        "rank": 35,
        "winRate": 49.253,
        "pickRate": 3.64834,
        "banRate": 2.4013799999999996
      },
      {
        "key": "varus",
        "name": "惩戒之箭",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Varus.png",
        "tier": 5,
        "rank": 36,
        "winRate": 49.472699999999996,
        "pickRate": 3.11131,
        "banRate": 0.696959
      },
      {
        "key": "xerath",
        "name": "远古巫灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Xerath.png",
        "tier": 5,
        "rank": 37,
        "winRate": 51.3827,
        "pickRate": 0.611905,
        "banRate": 7.32367
      },
      {
        "key": "syndra",
        "name": "暗黑元首",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Syndra.png",
        "tier": 5,
        "rank": 38,
        "winRate": 49.7569,
        "pickRate": 0.7046290000000001,
        "banRate": 7.198060000000001
      }
    ],
    "support": [
      {
        "key": "thresh",
        "name": "魂锁典狱长",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Thresh.png",
        "tier": 1,
        "rank": 1,
        "winRate": 50.9712,
        "pickRate": 13.2333,
        "banRate": 11.552
      },
      {
        "key": "leona",
        "name": "曙光女神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Leona.png",
        "tier": 1,
        "rank": 2,
        "winRate": 51.6354,
        "pickRate": 8.31736,
        "banRate": 10.4978
      },
      {
        "key": "nami",
        "name": "唤潮鲛姬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Nami.png",
        "tier": 1,
        "rank": 3,
        "winRate": 50.9903,
        "pickRate": 10.2348,
        "banRate": 1.2782399999999998
      },
      {
        "key": "blitzcrank",
        "name": "蒸汽机器人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Blitzcrank.png",
        "tier": 1,
        "rank": 4,
        "winRate": 51.1188,
        "pickRate": 7.745589999999999,
        "banRate": 16.5459
      },
      {
        "key": "alistar",
        "name": "牛头酋长",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Alistar.png",
        "tier": 1,
        "rank": 5,
        "winRate": 51.247600000000006,
        "pickRate": 7.00143,
        "banRate": 2.99263
      },
      {
        "key": "braum",
        "name": "弗雷尔卓德之心",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Braum.png",
        "tier": 2,
        "rank": 6,
        "winRate": 51.6572,
        "pickRate": 4.990760000000001,
        "banRate": 6.20323
      },
      {
        "key": "senna",
        "name": "涤魂圣枪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Senna.png",
        "tier": 2,
        "rank": 7,
        "winRate": 51.3513,
        "pickRate": 5.80261,
        "banRate": 1.35749
      },
      {
        "key": "lulu",
        "name": "仙灵女巫",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Lulu.png",
        "tier": 2,
        "rank": 8,
        "winRate": 49.694700000000005,
        "pickRate": 11.8751,
        "banRate": 16.2963
      },
      {
        "key": "rell",
        "name": "镕铁少女",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Rell.png",
        "tier": 2,
        "rank": 9,
        "winRate": 51.775800000000004,
        "pickRate": 3.8584899999999998,
        "banRate": 1.3740999999999999
      },
      {
        "key": "sona",
        "name": "琴瑟仙女",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Sona.png",
        "tier": 2,
        "rank": 10,
        "winRate": 51.678000000000004,
        "pickRate": 4.07757,
        "banRate": 0.28198300000000004
      },
      {
        "key": "janna",
        "name": "风暴之怒",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Janna.png",
        "tier": 2,
        "rank": 11,
        "winRate": 51.455,
        "pickRate": 4.27127,
        "banRate": 1.0827
      },
      {
        "key": "rakan",
        "name": "幻翎",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Rakan.png",
        "tier": 2,
        "rank": 12,
        "winRate": 51.2065,
        "pickRate": 4.85227,
        "banRate": 0.438849
      },
      {
        "key": "seraphine",
        "name": "星籁歌姬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Seraphine.png",
        "tier": 2,
        "rank": 13,
        "winRate": 50.495000000000005,
        "pickRate": 6.79061,
        "banRate": 4.61839
      },
      {
        "key": "nautilus",
        "name": "深海泰坦",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Nautilus.png",
        "tier": 2,
        "rank": 14,
        "winRate": 49.3634,
        "pickRate": 10.9334,
        "banRate": 16.7758
      },
      {
        "key": "zilean",
        "name": "时光守护者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Zilean.png",
        "tier": 2,
        "rank": 15,
        "winRate": 51.837999999999994,
        "pickRate": 2.97502,
        "banRate": 1.88194
      },
      {
        "key": "soraka",
        "name": "众星之子",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Soraka.png",
        "tier": 2,
        "rank": 16,
        "winRate": 50.9409,
        "pickRate": 4.44443,
        "banRate": 2.13976
      },
      {
        "key": "milio",
        "name": "明烛",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Milio.png",
        "tier": 2,
        "rank": 17,
        "winRate": 50.40599999999999,
        "pickRate": 5.82188,
        "banRate": 4.07538
      },
      {
        "key": "velkoz",
        "name": "虚空之眼",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Velkoz.png",
        "tier": 2,
        "rank": 18,
        "winRate": 50.9247,
        "pickRate": 3.3193599999999996,
        "banRate": 2.6103500000000004
      },
      {
        "key": "pyke",
        "name": "血港鬼影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Pyke.png",
        "tier": 2,
        "rank": 19,
        "winRate": 49.5316,
        "pickRate": 5.68919,
        "banRate": 24.6052
      },
      {
        "key": "taric",
        "name": "瓦洛兰之盾",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Taric.png",
        "tier": 3,
        "rank": 20,
        "winRate": 52.46039999999999,
        "pickRate": 1.15649,
        "banRate": 0.22899
      },
      {
        "key": "karma",
        "name": "天启者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Karma.png",
        "tier": 3,
        "rank": 21,
        "winRate": 48.6428,
        "pickRate": 7.90709,
        "banRate": 3.45875
      },
      {
        "key": "maokai",
        "name": "扭曲树精",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Maokai.png",
        "tier": 3,
        "rank": 22,
        "winRate": 51.3344,
        "pickRate": 1.81067,
        "banRate": 0.19582699999999997
      },
      {
        "key": "zyra",
        "name": "荆棘之兴",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Zyra.png",
        "tier": 3,
        "rank": 23,
        "winRate": 50.4147,
        "pickRate": 2.65257,
        "banRate": 5.18688
      },
      {
        "key": "lux",
        "name": "光辉女郎",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Lux.png",
        "tier": 3,
        "rank": 24,
        "winRate": 48.832300000000004,
        "pickRate": 6.07706,
        "banRate": 3.89213
      },
      {
        "key": "galio",
        "name": "正义巨像",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Galio.png",
        "tier": 3,
        "rank": 25,
        "winRate": 51.697700000000005,
        "pickRate": 1.31428,
        "banRate": 2.63061
      },
      {
        "key": "bard",
        "name": "星界游神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Bard.png",
        "tier": 3,
        "rank": 26,
        "winRate": 49.4777,
        "pickRate": 4.49397,
        "banRate": 1.77012
      },
      {
        "key": "morgana",
        "name": "堕落天使",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Morgana.png",
        "tier": 3,
        "rank": 27,
        "winRate": 49.4765,
        "pickRate": 3.97331,
        "banRate": 17.1827
      },
      {
        "key": "poppy",
        "name": "圣锤之毅",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Poppy.png",
        "tier": 3,
        "rank": 28,
        "winRate": 50.66589999999999,
        "pickRate": 1.7798999999999998,
        "banRate": 3.3232999999999997
      },
      {
        "key": "renata",
        "name": "炼金男爵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Renata.png",
        "tier": 4,
        "rank": 29,
        "winRate": 50.2503,
        "pickRate": 1.9145800000000002,
        "banRate": 0.45620299999999997
      },
      {
        "key": "yuumi",
        "name": "魔法猫咪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Yuumi.png",
        "tier": 4,
        "rank": 30,
        "winRate": 47.8805,
        "pickRate": 5.65996,
        "banRate": 8.78209
      },
      {
        "key": "amumu",
        "name": "殇之木乃伊",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Amumu.png",
        "tier": 4,
        "rank": 31,
        "winRate": 51.8166,
        "pickRate": 0.682884,
        "banRate": 0.919734
      },
      {
        "key": "tahmkench",
        "name": "河流之王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/TahmKench.png",
        "tier": 4,
        "rank": 32,
        "winRate": 49.5029,
        "pickRate": 2.12079,
        "banRate": 2.1414
      },
      {
        "key": "brand",
        "name": "复仇焰魂",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Brand.png",
        "tier": 4,
        "rank": 33,
        "winRate": 49.0776,
        "pickRate": 2.0649,
        "banRate": 2.44407
      },
      {
        "key": "xerath",
        "name": "远古巫灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Xerath.png",
        "tier": 4,
        "rank": 34,
        "winRate": 48.315599999999996,
        "pickRate": 2.76155,
        "banRate": 7.4794
      },
      {
        "key": "pantheon",
        "name": "不屈之枪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Pantheon.png",
        "tier": 4,
        "rank": 35,
        "winRate": 47.9722,
        "pickRate": 3.3237099999999997,
        "banRate": 3.27922
      },
      {
        "key": "neeko",
        "name": "万花通灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Neeko.png",
        "tier": 4,
        "rank": 36,
        "winRate": 48.8155,
        "pickRate": 2.11498,
        "banRate": 0.8688649999999999
      },
      {
        "key": "swain",
        "name": "诺克萨斯统领",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Swain.png",
        "tier": 4,
        "rank": 37,
        "winRate": 48.099,
        "pickRate": 2.88075,
        "banRate": 2.25813
      },
      {
        "key": "elise",
        "name": "蜘蛛女皇",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Elise.png",
        "tier": 4,
        "rank": 38,
        "winRate": 50.4594,
        "pickRate": 0.772837,
        "banRate": 1.97628
      },
      {
        "key": "hwei",
        "name": "异画师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Hwei.png",
        "tier": 5,
        "rank": 39,
        "winRate": 49.8831,
        "pickRate": 0.611828,
        "banRate": 2.22556
      },
      {
        "key": "leblanc",
        "name": "诡术妖姬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Leblanc.png",
        "tier": 5,
        "rank": 40,
        "winRate": 48.5769,
        "pickRate": 0.728481,
        "banRate": 17.5851
      },
      {
        "key": "sylas",
        "name": "解脱者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Sylas.png",
        "tier": 5,
        "rank": 41,
        "winRate": 47.4061,
        "pickRate": 1.2323,
        "banRate": 16.5894
      },
      {
        "key": "shaco",
        "name": "恶魔小丑",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Shaco.png",
        "tier": 5,
        "rank": 42,
        "winRate": 47.6009,
        "pickRate": 1.14218,
        "banRate": 17.8291
      },
      {
        "key": "zoe",
        "name": "暮光星灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Zoe.png",
        "tier": 5,
        "rank": 43,
        "winRate": 47.860200000000006,
        "pickRate": 0.953796,
        "banRate": 3.95897
      },
      {
        "key": "shen",
        "name": "暮光之眼",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Shen.png",
        "tier": 5,
        "rank": 44,
        "winRate": 48.3944,
        "pickRate": 0.628863,
        "banRate": 0.657853
      },
      {
        "key": "camille",
        "name": "青钢影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Camille.png",
        "tier": 5,
        "rank": 45,
        "winRate": 46.8765,
        "pickRate": 1.32587,
        "banRate": 1.8136599999999998
      },
      {
        "key": "ashe",
        "name": "寒冰射手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Ashe.png",
        "tier": 5,
        "rank": 46,
        "winRate": 44.344699999999996,
        "pickRate": 0.856878,
        "banRate": 1.5523500000000001
      }
    ]
  }
};
