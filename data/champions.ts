/* eslint-disable */
// 本文件由 scripts/update-champions.mjs 自动生成，请勿手动编辑。
// 英雄数据来自 OP.GG（16.21 版本快照），可用 npm run update:champions 更新。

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
  "patch": "16.21",
  "updatedAt": "2026-10-29T06:22:09.113Z",
  "positions": {
    "top": [
      {
        "key": "malphite",
        "name": "熔岩巨兽",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Malphite.png",
        "tier": 1,
        "rank": 1,
        "winRate": 51.3757,
        "pickRate": 7.1052100000000005,
        "banRate": 18.3031
      },
      {
        "key": "darius",
        "name": "诺克萨斯之手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Darius.png",
        "tier": 1,
        "rank": 2,
        "winRate": 50.9385,
        "pickRate": 7.56897,
        "banRate": 13.9793
      },
      {
        "key": "garen",
        "name": "德玛西亚之力",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Garen.png",
        "tier": 1,
        "rank": 3,
        "winRate": 50.9251,
        "pickRate": 6.2425500000000005,
        "banRate": 4.49027
      },
      {
        "key": "ornn",
        "name": "山隐之焰",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Ornn.png",
        "tier": 1,
        "rank": 4,
        "winRate": 51.52290000000001,
        "pickRate": 3.88837,
        "banRate": 0.6027750000000001
      },
      {
        "key": "shen",
        "name": "暮光之眼",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Shen.png",
        "tier": 1,
        "rank": 5,
        "winRate": 51.5441,
        "pickRate": 3.75099,
        "banRate": 0.7595679999999999
      },
      {
        "key": "sett",
        "name": "腕豪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Sett.png",
        "tier": 1,
        "rank": 6,
        "winRate": 50.51520000000001,
        "pickRate": 6.32922,
        "banRate": 2.79953
      },
      {
        "key": "gangplank",
        "name": "海洋之灾",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Gangplank.png",
        "tier": 1,
        "rank": 7,
        "winRate": 50.7504,
        "pickRate": 5.13527,
        "banRate": 8.93781
      },
      {
        "key": "mordekaiser",
        "name": "铁铠冥魂",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Mordekaiser.png",
        "tier": 2,
        "rank": 8,
        "winRate": 50.417,
        "pickRate": 5.42534,
        "banRate": 8.50068
      },
      {
        "key": "aatrox",
        "name": "暗裔剑魔",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Aatrox.png",
        "tier": 2,
        "rank": 9,
        "winRate": 50.072300000000006,
        "pickRate": 6.317159999999999,
        "banRate": 7.153180000000001
      },
      {
        "key": "camille",
        "name": "青钢影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Camille.png",
        "tier": 2,
        "rank": 10,
        "winRate": 50.8294,
        "pickRate": 4.29694,
        "banRate": 1.93634
      },
      {
        "key": "fiora",
        "name": "无双剑姬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Fiora.png",
        "tier": 2,
        "rank": 11,
        "winRate": 50.6305,
        "pickRate": 4.5662899999999995,
        "banRate": 6.26318
      },
      {
        "key": "sion",
        "name": "亡灵战神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Sion.png",
        "tier": 2,
        "rank": 12,
        "winRate": 51.01219999999999,
        "pickRate": 3.79331,
        "banRate": 0.697493
      },
      {
        "key": "irelia",
        "name": "刀锋舞者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Irelia.png",
        "tier": 2,
        "rank": 13,
        "winRate": 50.3497,
        "pickRate": 4.54967,
        "banRate": 12.7033
      },
      {
        "key": "renekton",
        "name": "荒漠屠夫",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Renekton.png",
        "tier": 2,
        "rank": 14,
        "winRate": 49.9959,
        "pickRate": 5.83153,
        "banRate": 4.25078
      },
      {
        "key": "teemo",
        "name": "迅捷斥候",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Teemo.png",
        "tier": 2,
        "rank": 15,
        "winRate": 50.6423,
        "pickRate": 3.9409,
        "banRate": 6.74554
      },
      {
        "key": "yone",
        "name": "封魔剑魂",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Yone.png",
        "tier": 2,
        "rank": 16,
        "winRate": 48.9187,
        "pickRate": 8.2871,
        "banRate": 15.2473
      },
      {
        "key": "nasus",
        "name": "沙漠死神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Nasus.png",
        "tier": 2,
        "rank": 17,
        "winRate": 50.6054,
        "pickRate": 3.8045500000000003,
        "banRate": 11.8534
      },
      {
        "key": "singed",
        "name": "炼金术士",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Singed.png",
        "tier": 2,
        "rank": 18,
        "winRate": 51.5907,
        "pickRate": 2.19964,
        "banRate": 0.670603
      },
      {
        "key": "jax",
        "name": "武器大师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Jax.png",
        "tier": 3,
        "rank": 19,
        "winRate": 49.3807,
        "pickRate": 6.0677,
        "banRate": 10.122
      },
      {
        "key": "chogath",
        "name": "虚空恐惧",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Chogath.png",
        "tier": 3,
        "rank": 20,
        "winRate": 50.60210000000001,
        "pickRate": 3.01583,
        "banRate": 8.36687
      },
      {
        "key": "kayle",
        "name": "正义天使",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Kayle.png",
        "tier": 3,
        "rank": 21,
        "winRate": 51.2961,
        "pickRate": 2.12659,
        "banRate": 1.30411
      },
      {
        "key": "pantheon",
        "name": "不屈之枪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Pantheon.png",
        "tier": 3,
        "rank": 22,
        "winRate": 49.8709,
        "pickRate": 4.27622,
        "banRate": 3.60119
      },
      {
        "key": "warwick",
        "name": "祖安怒兽",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Warwick.png",
        "tier": 3,
        "rank": 23,
        "winRate": 52.0146,
        "pickRate": 1.40199,
        "banRate": 1.57854
      },
      {
        "key": "yasuo",
        "name": "疾风剑豪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Yasuo.png",
        "tier": 3,
        "rank": 24,
        "winRate": 49.5555,
        "pickRate": 3.6866000000000003,
        "banRate": 25.8387
      },
      {
        "key": "tryndamere",
        "name": "蛮族之王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Tryndamere.png",
        "tier": 3,
        "rank": 25,
        "winRate": 50.4338,
        "pickRate": 3.01562,
        "banRate": 2.92051
      },
      {
        "key": "urgot",
        "name": "无畏战车",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Urgot.png",
        "tier": 3,
        "rank": 26,
        "winRate": 50.8695,
        "pickRate": 2.43323,
        "banRate": 0.8921180000000001
      },
      {
        "key": "gwen",
        "name": "灵罗娃娃",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Gwen.png",
        "tier": 3,
        "rank": 27,
        "winRate": 50.74999999999999,
        "pickRate": 2.4122399999999997,
        "banRate": 3.29122
      },
      {
        "key": "drmundo",
        "name": "祖安狂人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/DrMundo.png",
        "tier": 3,
        "rank": 28,
        "winRate": 50.0803,
        "pickRate": 3.3087600000000004,
        "banRate": 2.29
      },
      {
        "key": "olaf",
        "name": "狂战士",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Olaf.png",
        "tier": 3,
        "rank": 29,
        "winRate": 50.267300000000006,
        "pickRate": 2.84261,
        "banRate": 3.6123000000000003
      },
      {
        "key": "illaoi",
        "name": "海兽祭司",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Illaoi.png",
        "tier": 3,
        "rank": 30,
        "winRate": 50.4352,
        "pickRate": 2.48972,
        "banRate": 5.31103
      },
      {
        "key": "kled",
        "name": "暴怒骑士",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Kled.png",
        "tier": 3,
        "rank": 31,
        "winRate": 51.139900000000004,
        "pickRate": 1.68273,
        "banRate": 0.952179
      },
      {
        "key": "akali",
        "name": "离群之刺",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Akali.png",
        "tier": 3,
        "rank": 32,
        "winRate": 49.3687,
        "pickRate": 3.3891699999999996,
        "banRate": 17.1324
      },
      {
        "key": "zaahen",
        "name": "不落魔锋",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Zaahen.png",
        "tier": 3,
        "rank": 33,
        "winRate": 50.126400000000004,
        "pickRate": 2.74919,
        "banRate": 1.10688
      },
      {
        "key": "gragas",
        "name": "酒桶",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Gragas.png",
        "tier": 4,
        "rank": 34,
        "winRate": 50.0188,
        "pickRate": 2.5416399999999997,
        "banRate": 0.8195410000000001
      },
      {
        "key": "quinn",
        "name": "德玛西亚之翼",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Quinn.png",
        "tier": 4,
        "rank": 35,
        "winRate": 52.09629999999999,
        "pickRate": 0.8207509999999999,
        "banRate": 0.749196
      },
      {
        "key": "poppy",
        "name": "圣锤之毅",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Poppy.png",
        "tier": 4,
        "rank": 36,
        "winRate": 51.8686,
        "pickRate": 0.9025200000000001,
        "banRate": 3.2969999999999997
      },
      {
        "key": "riven",
        "name": "放逐之刃",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Riven.png",
        "tier": 4,
        "rank": 37,
        "winRate": 50.052600000000005,
        "pickRate": 2.2668299999999997,
        "banRate": 1.43716
      },
      {
        "key": "tahmkench",
        "name": "河流之王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/TahmKench.png",
        "tier": 4,
        "rank": 38,
        "winRate": 50.452799999999996,
        "pickRate": 1.7907300000000002,
        "banRate": 2.24992
      },
      {
        "key": "gnar",
        "name": "迷失之牙",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Gnar.png",
        "tier": 4,
        "rank": 39,
        "winRate": 49.052299999999995,
        "pickRate": 3.3830999999999998,
        "banRate": 1.2111500000000002
      },
      {
        "key": "volibear",
        "name": "不灭狂雷",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Volibear.png",
        "tier": 4,
        "rank": 40,
        "winRate": 48.5988,
        "pickRate": 3.9170499999999997,
        "banRate": 2.10527
      },
      {
        "key": "yorick",
        "name": "牧魂人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Yorick.png",
        "tier": 4,
        "rank": 41,
        "winRate": 49.1996,
        "pickRate": 2.7369999999999997,
        "banRate": 5.52548
      },
      {
        "key": "kennen",
        "name": "狂暴之心",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Kennen.png",
        "tier": 4,
        "rank": 42,
        "winRate": 49.885600000000004,
        "pickRate": 1.87693,
        "banRate": 1.35688
      },
      {
        "key": "monkeyking",
        "name": "齐天大圣",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/MonkeyKing.png",
        "tier": 4,
        "rank": 43,
        "winRate": 50.8574,
        "pickRate": 0.937749,
        "banRate": 5.93331
      },
      {
        "key": "jayce",
        "name": "未来守护者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Jayce.png",
        "tier": 4,
        "rank": 44,
        "winRate": 47.421600000000005,
        "pickRate": 5.72291,
        "banRate": 7.120659999999999
      },
      {
        "key": "zac",
        "name": "生化魔人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Zac.png",
        "tier": 4,
        "rank": 45,
        "winRate": 52.0123,
        "pickRate": 0.511326,
        "banRate": 1.04383
      },
      {
        "key": "heimerdinger",
        "name": "大发明家",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Heimerdinger.png",
        "tier": 4,
        "rank": 46,
        "winRate": 50.341499999999996,
        "pickRate": 1.22728,
        "banRate": 2.0262599999999997
      },
      {
        "key": "anivia",
        "name": "冰晶凤凰",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Anivia.png",
        "tier": 4,
        "rank": 47,
        "winRate": 51.0668,
        "pickRate": 0.7409589999999999,
        "banRate": 2.16955
      },
      {
        "key": "ambessa",
        "name": "铁血狼母",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Ambessa.png",
        "tier": 4,
        "rank": 48,
        "winRate": 47.7271,
        "pickRate": 3.68006,
        "banRate": 4.5539700000000005
      },
      {
        "key": "lissandra",
        "name": "冰霜女巫",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Lissandra.png",
        "tier": 4,
        "rank": 49,
        "winRate": 51.260600000000004,
        "pickRate": 0.537832,
        "banRate": 4.00312
      },
      {
        "key": "sylas",
        "name": "解脱者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Sylas.png",
        "tier": 4,
        "rank": 50,
        "winRate": 49.3964,
        "pickRate": 1.17972,
        "banRate": 17.051
      },
      {
        "key": "vladimir",
        "name": "猩红收割者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Vladimir.png",
        "tier": 4,
        "rank": 51,
        "winRate": 49.451299999999996,
        "pickRate": 1.34128,
        "banRate": 6.41871
      },
      {
        "key": "trundle",
        "name": "巨魔之王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Trundle.png",
        "tier": 4,
        "rank": 52,
        "winRate": 48.9257,
        "pickRate": 1.69663,
        "banRate": 0.406352
      },
      {
        "key": "aurora",
        "name": "双界灵兔",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Aurora.png",
        "tier": 5,
        "rank": 53,
        "winRate": 50.804700000000004,
        "pickRate": 0.537696,
        "banRate": 1.18814
      },
      {
        "key": "ksante",
        "name": "纳祖芒荣耀",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/KSante.png",
        "tier": 5,
        "rank": 54,
        "winRate": 46.5501,
        "pickRate": 3.67079,
        "banRate": 2.4088
      },
      {
        "key": "malzahar",
        "name": "虚空先知",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Malzahar.png",
        "tier": 5,
        "rank": 55,
        "winRate": 49.8952,
        "pickRate": 0.5526869999999999,
        "banRate": 8.585510000000001
      },
      {
        "key": "vayne",
        "name": "暗夜猎手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Vayne.png",
        "tier": 5,
        "rank": 56,
        "winRate": 48.3871,
        "pickRate": 1.2146000000000001,
        "banRate": 3.77074
      },
      {
        "key": "swain",
        "name": "诺克萨斯统领",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Swain.png",
        "tier": 5,
        "rank": 57,
        "winRate": 50.0332,
        "pickRate": 0.51262,
        "banRate": 1.75381
      },
      {
        "key": "masteryi",
        "name": "无极剑圣",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/MasterYi.png",
        "tier": 5,
        "rank": 58,
        "winRate": 48.6867,
        "pickRate": 0.565566,
        "banRate": 14.1709
      },
      {
        "key": "rumble",
        "name": "机械公敌",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Rumble.png",
        "tier": 5,
        "rank": 59,
        "winRate": 46.8457,
        "pickRate": 1.55537,
        "banRate": 0.5574
      },
      {
        "key": "ryze",
        "name": "符文法师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Ryze.png",
        "tier": 5,
        "rank": 60,
        "winRate": 48.4234,
        "pickRate": 0.598614,
        "banRate": 0.440541
      },
      {
        "key": "udyr",
        "name": "兽灵行者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Udyr.png",
        "tier": 5,
        "rank": 61,
        "winRate": 48.1499,
        "pickRate": 0.57272,
        "banRate": 0.933138
      },
      {
        "key": "varus",
        "name": "惩戒之箭",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Varus.png",
        "tier": 5,
        "rank": 62,
        "winRate": 46.9139,
        "pickRate": 0.710977,
        "banRate": 1.0451300000000001
      }
    ],
    "jungle": [
      {
        "key": "monkeyking",
        "name": "齐天大圣",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/MonkeyKing.png",
        "tier": 1,
        "rank": 1,
        "winRate": 51.7229,
        "pickRate": 6.3277399999999995,
        "banRate": 6.15902
      },
      {
        "key": "chogath",
        "name": "虚空恐惧",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Chogath.png",
        "tier": 1,
        "rank": 2,
        "winRate": 51.761199999999995,
        "pickRate": 5.729979999999999,
        "banRate": 8.39564
      },
      {
        "key": "lillia",
        "name": "含羞蓓蕾",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Lillia.png",
        "tier": 1,
        "rank": 3,
        "winRate": 51.6916,
        "pickRate": 5.3198099999999995,
        "banRate": 5.11379
      },
      {
        "key": "briar",
        "name": "狂厄蔷薇",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Briar.png",
        "tier": 2,
        "rank": 4,
        "winRate": 51.526700000000005,
        "pickRate": 4.257070000000001,
        "banRate": 8.54815
      },
      {
        "key": "masteryi",
        "name": "无极剑圣",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/MasterYi.png",
        "tier": 2,
        "rank": 5,
        "winRate": 50.568400000000004,
        "pickRate": 6.11709,
        "banRate": 15.9081
      },
      {
        "key": "kayn",
        "name": "影流之镰",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Kayn.png",
        "tier": 2,
        "rank": 6,
        "winRate": 49.9869,
        "pickRate": 7.53023,
        "banRate": 5.69749
      },
      {
        "key": "viego",
        "name": "破败之王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Viego.png",
        "tier": 2,
        "rank": 7,
        "winRate": 49.6331,
        "pickRate": 8.255329999999999,
        "banRate": 6.76277
      },
      {
        "key": "shaco",
        "name": "恶魔小丑",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Shaco.png",
        "tier": 2,
        "rank": 8,
        "winRate": 50.879799999999996,
        "pickRate": 4.3026599999999995,
        "banRate": 17.2194
      },
      {
        "key": "shyvana",
        "name": "龙血武姬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Shyvana.png",
        "tier": 2,
        "rank": 9,
        "winRate": 51.3294,
        "pickRate": 3.8834,
        "banRate": 4.69054
      },
      {
        "key": "sylas",
        "name": "解脱者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Sylas.png",
        "tier": 2,
        "rank": 10,
        "winRate": 49.7209,
        "pickRate": 6.4425300000000005,
        "banRate": 17.566499999999998
      },
      {
        "key": "jarvaniv",
        "name": "德玛西亚皇子",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/JarvanIV.png",
        "tier": 2,
        "rank": 11,
        "winRate": 49.963499999999996,
        "pickRate": 7.054589999999999,
        "banRate": 1.4430800000000001
      },
      {
        "key": "ekko",
        "name": "时间刺客",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Ekko.png",
        "tier": 2,
        "rank": 12,
        "winRate": 50.507000000000005,
        "pickRate": 5.10475,
        "banRate": 2.90124
      },
      {
        "key": "elise",
        "name": "蜘蛛女皇",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Elise.png",
        "tier": 2,
        "rank": 13,
        "winRate": 51.4392,
        "pickRate": 3.38225,
        "banRate": 2.4520299999999997
      },
      {
        "key": "khazix",
        "name": "虚空掠夺者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Khazix.png",
        "tier": 2,
        "rank": 14,
        "winRate": 49.7337,
        "pickRate": 6.96715,
        "banRate": 4.48474
      },
      {
        "key": "talon",
        "name": "刀锋之影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Talon.png",
        "tier": 3,
        "rank": 15,
        "winRate": 49.9549,
        "pickRate": 5.4940299999999995,
        "banRate": 10.091
      },
      {
        "key": "belveth",
        "name": "虚空女皇",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Belveth.png",
        "tier": 3,
        "rank": 16,
        "winRate": 51.841499999999996,
        "pickRate": 2.48484,
        "banRate": 3.8375899999999996
      },
      {
        "key": "graves",
        "name": "法外狂徒",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Graves.png",
        "tier": 3,
        "rank": 17,
        "winRate": 49.1572,
        "pickRate": 7.75947,
        "banRate": 9.60757
      },
      {
        "key": "warwick",
        "name": "祖安怒兽",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Warwick.png",
        "tier": 3,
        "rank": 18,
        "winRate": 51.2618,
        "pickRate": 2.90071,
        "banRate": 1.6166099999999999
      },
      {
        "key": "zyra",
        "name": "荆棘之兴",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Zyra.png",
        "tier": 3,
        "rank": 19,
        "winRate": 51.9103,
        "pickRate": 2.07223,
        "banRate": 4.01419
      },
      {
        "key": "leesin",
        "name": "盲僧",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/LeeSin.png",
        "tier": 3,
        "rank": 20,
        "winRate": 47.5598,
        "pickRate": 12.2423,
        "banRate": 15.0036
      },
      {
        "key": "zac",
        "name": "生化魔人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Zac.png",
        "tier": 3,
        "rank": 21,
        "winRate": 51.2709,
        "pickRate": 2.63966,
        "banRate": 1.1302299999999998
      },
      {
        "key": "taliyah",
        "name": "岩雀",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Taliyah.png",
        "tier": 3,
        "rank": 22,
        "winRate": 51.65650000000001,
        "pickRate": 1.96789,
        "banRate": 0.678811
      },
      {
        "key": "xinzhao",
        "name": "德邦总管",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/XinZhao.png",
        "tier": 3,
        "rank": 23,
        "winRate": 50.354,
        "pickRate": 3.47832,
        "banRate": 0.8372259999999999
      },
      {
        "key": "rammus",
        "name": "披甲龙龟",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Rammus.png",
        "tier": 3,
        "rank": 24,
        "winRate": 51.8277,
        "pickRate": 1.72603,
        "banRate": 4.31014
      },
      {
        "key": "sejuani",
        "name": "北地之怒",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Sejuani.png",
        "tier": 3,
        "rank": 25,
        "winRate": 51.296,
        "pickRate": 2.16714,
        "banRate": 0.23809399999999997
      },
      {
        "key": "nidalee",
        "name": "狂野女猎手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Nidalee.png",
        "tier": 3,
        "rank": 26,
        "winRate": 50.634100000000004,
        "pickRate": 2.79237,
        "banRate": 2.51724
      },
      {
        "key": "udyr",
        "name": "兽灵行者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Udyr.png",
        "tier": 3,
        "rank": 27,
        "winRate": 51.5543,
        "pickRate": 1.8266399999999998,
        "banRate": 0.971966
      },
      {
        "key": "hecarim",
        "name": "战争之影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Hecarim.png",
        "tier": 3,
        "rank": 28,
        "winRate": 49.004,
        "pickRate": 5.40156,
        "banRate": 7.836269999999999
      },
      {
        "key": "reksai",
        "name": "虚空遁地兽",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/RekSai.png",
        "tier": 3,
        "rank": 29,
        "winRate": 52.0654,
        "pickRate": 1.39761,
        "banRate": 0.5991179999999999
      },
      {
        "key": "diana",
        "name": "皎月女神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Diana.png",
        "tier": 3,
        "rank": 30,
        "winRate": 49.8959,
        "pickRate": 3.48537,
        "banRate": 3.4721
      },
      {
        "key": "evelynn",
        "name": "痛苦之拥",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Evelynn.png",
        "tier": 3,
        "rank": 31,
        "winRate": 50.4447,
        "pickRate": 2.7079,
        "banRate": 2.16382
      },
      {
        "key": "nunu",
        "name": "雪原双子",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Nunu.png",
        "tier": 3,
        "rank": 32,
        "winRate": 50.9795,
        "pickRate": 2.12297,
        "banRate": 0.526657
      },
      {
        "key": "fiddlesticks",
        "name": "远古恐惧",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Fiddlesticks.png",
        "tier": 3,
        "rank": 33,
        "winRate": 51.0714,
        "pickRate": 1.9566900000000003,
        "banRate": 1.19221
      },
      {
        "key": "amumu",
        "name": "殇之木乃伊",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Amumu.png",
        "tier": 3,
        "rank": 34,
        "winRate": 51.04070000000001,
        "pickRate": 1.98166,
        "banRate": 0.9593559999999999
      },
      {
        "key": "ivern",
        "name": "翠神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Ivern.png",
        "tier": 4,
        "rank": 35,
        "winRate": 52.139599999999994,
        "pickRate": 1.09232,
        "banRate": 0.33505
      },
      {
        "key": "kindred",
        "name": "永猎双子",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Kindred.png",
        "tier": 4,
        "rank": 36,
        "winRate": 50.07470000000001,
        "pickRate": 2.6777800000000003,
        "banRate": 1.90322
      },
      {
        "key": "vi",
        "name": "皮城执法官",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Vi.png",
        "tier": 4,
        "rank": 37,
        "winRate": 48.8361,
        "pickRate": 4.4035400000000005,
        "banRate": 1.33768
      },
      {
        "key": "nocturne",
        "name": "永恒梦魇",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Nocturne.png",
        "tier": 4,
        "rank": 38,
        "winRate": 48.866,
        "pickRate": 4.0440499999999995,
        "banRate": 8.59775
      },
      {
        "key": "darius",
        "name": "诺克萨斯之手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Darius.png",
        "tier": 4,
        "rank": 39,
        "winRate": 51.005,
        "pickRate": 1.29605,
        "banRate": 13.763900000000001
      },
      {
        "key": "naafiri",
        "name": "百裂冥犬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Naafiri.png",
        "tier": 4,
        "rank": 40,
        "winRate": 49.6606,
        "pickRate": 2.58837,
        "banRate": 7.991560000000001
      },
      {
        "key": "rengar",
        "name": "傲之追猎者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Rengar.png",
        "tier": 4,
        "rank": 41,
        "winRate": 48.2976,
        "pickRate": 4.03686,
        "banRate": 7.412789999999999
      },
      {
        "key": "gwen",
        "name": "灵罗娃娃",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Gwen.png",
        "tier": 4,
        "rank": 42,
        "winRate": 51.2802,
        "pickRate": 0.91946,
        "banRate": 3.23021
      },
      {
        "key": "skarner",
        "name": "上古领主",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Skarner.png",
        "tier": 4,
        "rank": 43,
        "winRate": 51.1265,
        "pickRate": 0.9906929999999999,
        "banRate": 0.22757900000000003
      },
      {
        "key": "aatrox",
        "name": "暗裔剑魔",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Aatrox.png",
        "tier": 4,
        "rank": 44,
        "winRate": 50.889700000000005,
        "pickRate": 0.9493100000000001,
        "banRate": 6.871969999999999
      },
      {
        "key": "qiyana",
        "name": "元素女皇",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Qiyana.png",
        "tier": 5,
        "rank": 45,
        "winRate": 45.697900000000004,
        "pickRate": 7.081999999999999,
        "banRate": 15.467500000000001
      },
      {
        "key": "gragas",
        "name": "酒桶",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Gragas.png",
        "tier": 5,
        "rank": 46,
        "winRate": 50.926300000000005,
        "pickRate": 0.765323,
        "banRate": 0.771948
      },
      {
        "key": "quinn",
        "name": "德玛西亚之翼",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Quinn.png",
        "tier": 5,
        "rank": 47,
        "winRate": 49.689699999999995,
        "pickRate": 1.13689,
        "banRate": 0.756814
      },
      {
        "key": "karthus",
        "name": "死亡颂唱者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Karthus.png",
        "tier": 5,
        "rank": 48,
        "winRate": 49.2645,
        "pickRate": 1.36511,
        "banRate": 0.9680120000000001
      },
      {
        "key": "trundle",
        "name": "巨魔之王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Trundle.png",
        "tier": 5,
        "rank": 49,
        "winRate": 50.566100000000006,
        "pickRate": 0.695107,
        "banRate": 0.386673
      },
      {
        "key": "volibear",
        "name": "不灭狂雷",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Volibear.png",
        "tier": 5,
        "rank": 50,
        "winRate": 49.6038,
        "pickRate": 1.03588,
        "banRate": 2.03957
      },
      {
        "key": "zed",
        "name": "影流之主",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Zed.png",
        "tier": 5,
        "rank": 51,
        "winRate": 46.8777,
        "pickRate": 2.63233,
        "banRate": 23.5394
      },
      {
        "key": "fizz",
        "name": "潮汐海灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Fizz.png",
        "tier": 5,
        "rank": 52,
        "winRate": 50.2171,
        "pickRate": 0.64063,
        "banRate": 6.4028
      },
      {
        "key": "jayce",
        "name": "未来守护者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Jayce.png",
        "tier": 5,
        "rank": 53,
        "winRate": 47.151700000000005,
        "pickRate": 1.9256900000000001,
        "banRate": 7.06648
      },
      {
        "key": "jax",
        "name": "武器大师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Jax.png",
        "tier": 5,
        "rank": 54,
        "winRate": 48.7595,
        "pickRate": 0.8832319999999999,
        "banRate": 9.85966
      },
      {
        "key": "malphite",
        "name": "熔岩巨兽",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Malphite.png",
        "tier": 5,
        "rank": 55,
        "winRate": 48.2306,
        "pickRate": 0.8262449999999999,
        "banRate": 17.582700000000003
      },
      {
        "key": "teemo",
        "name": "迅捷斥候",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Teemo.png",
        "tier": 5,
        "rank": 56,
        "winRate": 49.193999999999996,
        "pickRate": 0.5765870000000001,
        "banRate": 6.15986
      },
      {
        "key": "pantheon",
        "name": "不屈之枪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Pantheon.png",
        "tier": 5,
        "rank": 57,
        "winRate": 47.9809,
        "pickRate": 0.8971399999999999,
        "banRate": 3.4370199999999995
      },
      {
        "key": "locke",
        "name": "灰烬驱魔人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Locke.png",
        "tier": 5,
        "rank": 58,
        "winRate": 46.813900000000004,
        "pickRate": 0.909215,
        "banRate": 31.907999999999998
      },
      {
        "key": "ambessa",
        "name": "铁血狼母",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Ambessa.png",
        "tier": 5,
        "rank": 59,
        "winRate": 47.05,
        "pickRate": 0.631268,
        "banRate": 4.297750000000001
      }
    ],
    "mid": [
      {
        "key": "ahri",
        "name": "九尾妖狐",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Ahri.png",
        "tier": 1,
        "rank": 1,
        "winRate": 51.2441,
        "pickRate": 9.94781,
        "banRate": 3.2147500000000004
      },
      {
        "key": "yasuo",
        "name": "疾风剑豪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Yasuo.png",
        "tier": 1,
        "rank": 2,
        "winRate": 50.2354,
        "pickRate": 9.1859,
        "banRate": 25.975700000000003
      },
      {
        "key": "ekko",
        "name": "时间刺客",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Ekko.png",
        "tier": 1,
        "rank": 3,
        "winRate": 51.517100000000006,
        "pickRate": 5.25064,
        "banRate": 2.90297
      },
      {
        "key": "lissandra",
        "name": "冰霜女巫",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Lissandra.png",
        "tier": 1,
        "rank": 4,
        "winRate": 51.298500000000004,
        "pickRate": 5.44349,
        "banRate": 4.38606
      },
      {
        "key": "twistedfate",
        "name": "卡牌大师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/TwistedFate.png",
        "tier": 2,
        "rank": 5,
        "winRate": 51.3471,
        "pickRate": 4.98902,
        "banRate": 1.41595
      },
      {
        "key": "katarina",
        "name": "不祥之刃",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Katarina.png",
        "tier": 2,
        "rank": 6,
        "winRate": 50.5467,
        "pickRate": 6.53571,
        "banRate": 12.0237
      },
      {
        "key": "xerath",
        "name": "远古巫灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Xerath.png",
        "tier": 2,
        "rank": 7,
        "winRate": 51.345,
        "pickRate": 4.13142,
        "banRate": 7.89204
      },
      {
        "key": "vex",
        "name": "愁云使者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Vex.png",
        "tier": 2,
        "rank": 8,
        "winRate": 51.9649,
        "pickRate": 3.05823,
        "banRate": 4.4033500000000005
      },
      {
        "key": "fizz",
        "name": "潮汐海灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Fizz.png",
        "tier": 2,
        "rank": 9,
        "winRate": 50.97540000000001,
        "pickRate": 4.9602699999999995,
        "banRate": 7.00442
      },
      {
        "key": "vladimir",
        "name": "猩红收割者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Vladimir.png",
        "tier": 2,
        "rank": 10,
        "winRate": 51.2647,
        "pickRate": 4.1512,
        "banRate": 6.50047
      },
      {
        "key": "yone",
        "name": "封魔剑魂",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Yone.png",
        "tier": 2,
        "rank": 11,
        "winRate": 49.7074,
        "pickRate": 8.162840000000001,
        "banRate": 15.2519
      },
      {
        "key": "syndra",
        "name": "暗黑元首",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Syndra.png",
        "tier": 2,
        "rank": 12,
        "winRate": 49.7938,
        "pickRate": 8.24814,
        "banRate": 8.00961
      },
      {
        "key": "leblanc",
        "name": "诡术妖姬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Leblanc.png",
        "tier": 2,
        "rank": 13,
        "winRate": 50.421499999999995,
        "pickRate": 5.44289,
        "banRate": 18.0306
      },
      {
        "key": "zed",
        "name": "影流之主",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Zed.png",
        "tier": 2,
        "rank": 14,
        "winRate": 49.446200000000005,
        "pickRate": 8.09665,
        "banRate": 23.8186
      },
      {
        "key": "lux",
        "name": "光辉女郎",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Lux.png",
        "tier": 2,
        "rank": 15,
        "winRate": 50.955799999999996,
        "pickRate": 3.91124,
        "banRate": 3.87088
      },
      {
        "key": "locke",
        "name": "灰烬驱魔人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Locke.png",
        "tier": 2,
        "rank": 16,
        "winRate": 49.3919,
        "pickRate": 7.18541,
        "banRate": 33.0705
      },
      {
        "key": "hwei",
        "name": "异画师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Hwei.png",
        "tier": 3,
        "rank": 17,
        "winRate": 50.89789999999999,
        "pickRate": 3.57364,
        "banRate": 2.34502
      },
      {
        "key": "malzahar",
        "name": "虚空先知",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Malzahar.png",
        "tier": 3,
        "rank": 18,
        "winRate": 50.1298,
        "pickRate": 5.06912,
        "banRate": 9.27159
      },
      {
        "key": "diana",
        "name": "皎月女神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Diana.png",
        "tier": 3,
        "rank": 19,
        "winRate": 50.8186,
        "pickRate": 3.47444,
        "banRate": 3.4689200000000002
      },
      {
        "key": "gwen",
        "name": "灵罗娃娃",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Gwen.png",
        "tier": 3,
        "rank": 20,
        "winRate": 53.9604,
        "pickRate": 0.517972,
        "banRate": 3.01345
      },
      {
        "key": "aurora",
        "name": "双界灵兔",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Aurora.png",
        "tier": 3,
        "rank": 21,
        "winRate": 51.1988,
        "pickRate": 2.52461,
        "banRate": 1.29353
      },
      {
        "key": "akali",
        "name": "离群之刺",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Akali.png",
        "tier": 3,
        "rank": 22,
        "winRate": 48.6993,
        "pickRate": 7.805140000000001,
        "banRate": 17.2121
      },
      {
        "key": "kassadin",
        "name": "虚空行者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Kassadin.png",
        "tier": 3,
        "rank": 23,
        "winRate": 50.6931,
        "pickRate": 2.96444,
        "banRate": 2.6539099999999998
      },
      {
        "key": "veigar",
        "name": "邪恶小法师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Veigar.png",
        "tier": 3,
        "rank": 24,
        "winRate": 50.4141,
        "pickRate": 3.14481,
        "banRate": 1.0362
      },
      {
        "key": "sylas",
        "name": "解脱者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Sylas.png",
        "tier": 3,
        "rank": 25,
        "winRate": 48.6415,
        "pickRate": 6.69598,
        "banRate": 17.5614
      },
      {
        "key": "talon",
        "name": "刀锋之影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Talon.png",
        "tier": 3,
        "rank": 26,
        "winRate": 51.176100000000005,
        "pickRate": 1.6897499999999999,
        "banRate": 9.912749999999999
      },
      {
        "key": "zoe",
        "name": "暮光星灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Zoe.png",
        "tier": 3,
        "rank": 27,
        "winRate": 50.3599,
        "pickRate": 2.87793,
        "banRate": 3.5153999999999996
      },
      {
        "key": "taliyah",
        "name": "岩雀",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Taliyah.png",
        "tier": 3,
        "rank": 28,
        "winRate": 50.963800000000006,
        "pickRate": 1.9883499999999998,
        "banRate": 0.679781
      },
      {
        "key": "velkoz",
        "name": "虚空之眼",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Velkoz.png",
        "tier": 3,
        "rank": 29,
        "winRate": 51.88120000000001,
        "pickRate": 1.13352,
        "banRate": 1.9420199999999999
      },
      {
        "key": "anivia",
        "name": "冰晶凤凰",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Anivia.png",
        "tier": 3,
        "rank": 30,
        "winRate": 50.4672,
        "pickRate": 2.37588,
        "banRate": 2.28689
      },
      {
        "key": "galio",
        "name": "正义巨像",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Galio.png",
        "tier": 3,
        "rank": 31,
        "winRate": 49.243500000000004,
        "pickRate": 4.08547,
        "banRate": 1.88738
      },
      {
        "key": "annie",
        "name": "黑暗之女",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Annie.png",
        "tier": 3,
        "rank": 32,
        "winRate": 50.6988,
        "pickRate": 1.81054,
        "banRate": 0.558946
      },
      {
        "key": "aurelionsol",
        "name": "铸星龙王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/AurelionSol.png",
        "tier": 3,
        "rank": 33,
        "winRate": 50.8242,
        "pickRate": 1.6087799999999999,
        "banRate": 0.579718
      },
      {
        "key": "viktor",
        "name": "奥术先驱",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Viktor.png",
        "tier": 3,
        "rank": 34,
        "winRate": 47.938199999999995,
        "pickRate": 6.786059999999999,
        "banRate": 11.0256
      },
      {
        "key": "gragas",
        "name": "酒桶",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Gragas.png",
        "tier": 3,
        "rank": 35,
        "winRate": 52.6124,
        "pickRate": 0.535989,
        "banRate": 0.7611760000000001
      },
      {
        "key": "akshan",
        "name": "影哨",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Akshan.png",
        "tier": 3,
        "rank": 36,
        "winRate": 50.0444,
        "pickRate": 2.20219,
        "banRate": 2.00217
      },
      {
        "key": "pantheon",
        "name": "不屈之枪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Pantheon.png",
        "tier": 4,
        "rank": 37,
        "winRate": 50.9818,
        "pickRate": 1.02407,
        "banRate": 3.5035700000000003
      },
      {
        "key": "swain",
        "name": "诺克萨斯统领",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Swain.png",
        "tier": 4,
        "rank": 38,
        "winRate": 51.5621,
        "pickRate": 0.762449,
        "banRate": 1.80588
      },
      {
        "key": "qiyana",
        "name": "元素女皇",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Qiyana.png",
        "tier": 4,
        "rank": 39,
        "winRate": 48.5738,
        "pickRate": 2.62589,
        "banRate": 15.4116
      },
      {
        "key": "irelia",
        "name": "刀锋舞者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Irelia.png",
        "tier": 4,
        "rank": 40,
        "winRate": 48.3555,
        "pickRate": 2.83535,
        "banRate": 12.6855
      },
      {
        "key": "malphite",
        "name": "熔岩巨兽",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Malphite.png",
        "tier": 4,
        "rank": 41,
        "winRate": 50.0919,
        "pickRate": 0.770682,
        "banRate": 17.576800000000002
      },
      {
        "key": "orianna",
        "name": "发条魔灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Orianna.png",
        "tier": 4,
        "rank": 42,
        "winRate": 47.471999999999994,
        "pickRate": 4.06394,
        "banRate": 0.552082
      },
      {
        "key": "kogmaw",
        "name": "深渊巨口",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/KogMaw.png",
        "tier": 4,
        "rank": 43,
        "winRate": 50.4443,
        "pickRate": 0.729047,
        "banRate": 0.739632
      },
      {
        "key": "garen",
        "name": "德玛西亚之力",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Garen.png",
        "tier": 4,
        "rank": 44,
        "winRate": 50.874399999999994,
        "pickRate": 0.505488,
        "banRate": 4.173990000000001
      },
      {
        "key": "sion",
        "name": "亡灵战神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Sion.png",
        "tier": 4,
        "rank": 45,
        "winRate": 50.5597,
        "pickRate": 0.584709,
        "banRate": 0.655917
      },
      {
        "key": "kayle",
        "name": "正义天使",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Kayle.png",
        "tier": 4,
        "rank": 46,
        "winRate": 50.382099999999994,
        "pickRate": 0.512168,
        "banRate": 1.2089
      },
      {
        "key": "ziggs",
        "name": "爆破鬼才",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Ziggs.png",
        "tier": 5,
        "rank": 47,
        "winRate": 49.8941,
        "pickRate": 0.6052219999999999,
        "banRate": 0.728317
      },
      {
        "key": "brand",
        "name": "复仇焰魂",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Brand.png",
        "tier": 5,
        "rank": 48,
        "winRate": 49.6728,
        "pickRate": 0.608461,
        "banRate": 2.61613
      },
      {
        "key": "naafiri",
        "name": "百裂冥犬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Naafiri.png",
        "tier": 5,
        "rank": 49,
        "winRate": 49.2881,
        "pickRate": 0.6919329999999999,
        "banRate": 7.70081
      },
      {
        "key": "ryze",
        "name": "符文法师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Ryze.png",
        "tier": 5,
        "rank": 50,
        "winRate": 47.145900000000005,
        "pickRate": 2.37021,
        "banRate": 0.46730799999999995
      },
      {
        "key": "nasus",
        "name": "沙漠死神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Nasus.png",
        "tier": 5,
        "rank": 51,
        "winRate": 48.9762,
        "pickRate": 0.649219,
        "banRate": 11.0627
      },
      {
        "key": "azir",
        "name": "沙漠皇帝",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Azir.png",
        "tier": 5,
        "rank": 52,
        "winRate": 47.0586,
        "pickRate": 2.01885,
        "banRate": 0.317807
      },
      {
        "key": "cassiopeia",
        "name": "魔蛇之拥",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Cassiopeia.png",
        "tier": 5,
        "rank": 53,
        "winRate": 47.6721,
        "pickRate": 1.1682,
        "banRate": 1.21971
      },
      {
        "key": "jayce",
        "name": "未来守护者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Jayce.png",
        "tier": 5,
        "rank": 54,
        "winRate": 47.7908,
        "pickRate": 0.755971,
        "banRate": 6.94894
      },
      {
        "key": "mel",
        "name": "流光镜影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Mel.png",
        "tier": 5,
        "rank": 55,
        "winRate": 45.8766,
        "pickRate": 1.8459699999999999,
        "banRate": 8.88003
      },
      {
        "key": "tristana",
        "name": "麦林炮手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Tristana.png",
        "tier": 5,
        "rank": 56,
        "winRate": 46.1402,
        "pickRate": 0.645103,
        "banRate": 7.355689999999999
      },
      {
        "key": "smolder",
        "name": "炽炎雏龙",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Smolder.png",
        "tier": 5,
        "rank": 57,
        "winRate": 44.7057,
        "pickRate": 0.502181,
        "banRate": 1.39574
      }
    ],
    "adc": [
      {
        "key": "jinx",
        "name": "暴走萝莉",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Jinx.png",
        "tier": 1,
        "rank": 1,
        "winRate": 51.1705,
        "pickRate": 13.6181,
        "banRate": 7.472180000000001
      },
      {
        "key": "kaisa",
        "name": "虚空之女",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Kaisa.png",
        "tier": 1,
        "rank": 2,
        "winRate": 50.0568,
        "pickRate": 21.1563,
        "banRate": 4.00219
      },
      {
        "key": "xayah",
        "name": "逆羽",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Xayah.png",
        "tier": 1,
        "rank": 3,
        "winRate": 51.8528,
        "pickRate": 7.44172,
        "banRate": 1.98464
      },
      {
        "key": "jhin",
        "name": "戏命师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Jhin.png",
        "tier": 1,
        "rank": 4,
        "winRate": 49.838100000000004,
        "pickRate": 18.9851,
        "banRate": 2.35529
      },
      {
        "key": "missfortune",
        "name": "赏金猎人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/MissFortune.png",
        "tier": 2,
        "rank": 5,
        "winRate": 50.707800000000006,
        "pickRate": 9.03407,
        "banRate": 1.52277
      },
      {
        "key": "yasuo",
        "name": "疾风剑豪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Yasuo.png",
        "tier": 2,
        "rank": 6,
        "winRate": 52.1119,
        "pickRate": 2.40937,
        "banRate": 25.788100000000004
      },
      {
        "key": "twitch",
        "name": "瘟疫之源",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Twitch.png",
        "tier": 2,
        "rank": 7,
        "winRate": 50.9491,
        "pickRate": 5.56628,
        "banRate": 8.00752
      },
      {
        "key": "kogmaw",
        "name": "深渊巨口",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/KogMaw.png",
        "tier": 2,
        "rank": 8,
        "winRate": 52.2135,
        "pickRate": 2.42306,
        "banRate": 0.784742
      },
      {
        "key": "sivir",
        "name": "战争女神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Sivir.png",
        "tier": 3,
        "rank": 9,
        "winRate": 51.1211,
        "pickRate": 4.43403,
        "banRate": 1.6601899999999998
      },
      {
        "key": "velkoz",
        "name": "虚空之眼",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Velkoz.png",
        "tier": 3,
        "rank": 10,
        "winRate": 53.8521,
        "pickRate": 0.778957,
        "banRate": 1.8928099999999999
      },
      {
        "key": "karthus",
        "name": "死亡颂唱者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Karthus.png",
        "tier": 3,
        "rank": 11,
        "winRate": 54.1457,
        "pickRate": 0.654971,
        "banRate": 0.8479300000000001
      },
      {
        "key": "tristana",
        "name": "麦林炮手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Tristana.png",
        "tier": 3,
        "rank": 12,
        "winRate": 49.8196,
        "pickRate": 7.852810000000001,
        "banRate": 7.73205
      },
      {
        "key": "zeri",
        "name": "祖安花火",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Zeri.png",
        "tier": 3,
        "rank": 13,
        "winRate": 50.743300000000005,
        "pickRate": 4.7003900000000005,
        "banRate": 0.997934
      },
      {
        "key": "yunara",
        "name": "不破之誓",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Yunara.png",
        "tier": 3,
        "rank": 14,
        "winRate": 49.586999999999996,
        "pickRate": 8.70393,
        "banRate": 4.70465
      },
      {
        "key": "lux",
        "name": "光辉女郎",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Lux.png",
        "tier": 3,
        "rank": 15,
        "winRate": 53.212199999999996,
        "pickRate": 0.853671,
        "banRate": 3.66082
      },
      {
        "key": "aphelios",
        "name": "残月之肃",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Aphelios.png",
        "tier": 3,
        "rank": 16,
        "winRate": 49.543,
        "pickRate": 7.7122399999999995,
        "banRate": 3.8007199999999997
      },
      {
        "key": "lucian",
        "name": "圣枪游侠",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Lucian.png",
        "tier": 3,
        "rank": 17,
        "winRate": 49.2999,
        "pickRate": 8.668149999999999,
        "banRate": 2.29412
      },
      {
        "key": "caitlyn",
        "name": "皮城女警",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Caitlyn.png",
        "tier": 3,
        "rank": 18,
        "winRate": 48.2913,
        "pickRate": 12.7995,
        "banRate": 21.0418
      },
      {
        "key": "hwei",
        "name": "异画师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Hwei.png",
        "tier": 3,
        "rank": 19,
        "winRate": 52.8432,
        "pickRate": 0.96685,
        "banRate": 2.25867
      },
      {
        "key": "veigar",
        "name": "邪恶小法师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Veigar.png",
        "tier": 3,
        "rank": 20,
        "winRate": 52.5419,
        "pickRate": 1.07217,
        "banRate": 1.00006
      },
      {
        "key": "swain",
        "name": "诺克萨斯统领",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Swain.png",
        "tier": 3,
        "rank": 21,
        "winRate": 52.6657,
        "pickRate": 0.972019,
        "banRate": 1.80676
      },
      {
        "key": "ashe",
        "name": "寒冰射手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Ashe.png",
        "tier": 3,
        "rank": 22,
        "winRate": 49.5822,
        "pickRate": 5.727320000000001,
        "banRate": 1.57333
      },
      {
        "key": "smolder",
        "name": "炽炎雏龙",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Smolder.png",
        "tier": 3,
        "rank": 23,
        "winRate": 49.9681,
        "pickRate": 4.10685,
        "banRate": 1.53885
      },
      {
        "key": "nilah",
        "name": "不羁之悦",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Nilah.png",
        "tier": 3,
        "rank": 24,
        "winRate": 52.1004,
        "pickRate": 1.1154000000000002,
        "banRate": 1.8752600000000001
      },
      {
        "key": "draven",
        "name": "荣耀行刑官",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Draven.png",
        "tier": 3,
        "rank": 25,
        "winRate": 49.6946,
        "pickRate": 4.29736,
        "banRate": 15.0789
      },
      {
        "key": "aurelionsol",
        "name": "铸星龙王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/AurelionSol.png",
        "tier": 4,
        "rank": 26,
        "winRate": 52.7921,
        "pickRate": 0.622683,
        "banRate": 0.548432
      },
      {
        "key": "katarina",
        "name": "不祥之刃",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Katarina.png",
        "tier": 4,
        "rank": 27,
        "winRate": 51.7907,
        "pickRate": 0.9596669999999999,
        "banRate": 11.476
      },
      {
        "key": "samira",
        "name": "沙漠玫瑰",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Samira.png",
        "tier": 4,
        "rank": 28,
        "winRate": 49.7191,
        "pickRate": 3.63299,
        "banRate": 5.442559999999999
      },
      {
        "key": "ziggs",
        "name": "爆破鬼才",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Ziggs.png",
        "tier": 4,
        "rank": 29,
        "winRate": 51.038,
        "pickRate": 1.6393399999999998,
        "banRate": 0.785481
      },
      {
        "key": "varus",
        "name": "惩戒之箭",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Varus.png",
        "tier": 4,
        "rank": 30,
        "winRate": 49.4024,
        "pickRate": 4.26272,
        "banRate": 1.16772
      },
      {
        "key": "xerath",
        "name": "远古巫灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Xerath.png",
        "tier": 4,
        "rank": 31,
        "winRate": 52.1053,
        "pickRate": 0.719012,
        "banRate": 7.50485
      },
      {
        "key": "syndra",
        "name": "暗黑元首",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Syndra.png",
        "tier": 4,
        "rank": 32,
        "winRate": 51.634299999999996,
        "pickRate": 0.909791,
        "banRate": 7.80757
      },
      {
        "key": "kalista",
        "name": "复仇之矛",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Kalista.png",
        "tier": 4,
        "rank": 33,
        "winRate": 48.7191,
        "pickRate": 4.7061,
        "banRate": 1.89516
      },
      {
        "key": "vayne",
        "name": "暗夜猎手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Vayne.png",
        "tier": 4,
        "rank": 34,
        "winRate": 49.167,
        "pickRate": 3.54599,
        "banRate": 3.8608200000000004
      },
      {
        "key": "viktor",
        "name": "奥术先驱",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Viktor.png",
        "tier": 4,
        "rank": 35,
        "winRate": 50.065599999999996,
        "pickRate": 1.84147,
        "banRate": 10.9439
      },
      {
        "key": "ezreal",
        "name": "探险家",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Ezreal.png",
        "tier": 4,
        "rank": 36,
        "winRate": 46.2757,
        "pickRate": 12.285300000000001,
        "banRate": 3.9789900000000005
      },
      {
        "key": "corki",
        "name": "英勇投弹手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Corki.png",
        "tier": 4,
        "rank": 37,
        "winRate": 48.7162,
        "pickRate": 1.91893,
        "banRate": 0.32706599999999997
      },
      {
        "key": "seraphine",
        "name": "星籁歌姬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Seraphine.png",
        "tier": 4,
        "rank": 38,
        "winRate": 50.520900000000005,
        "pickRate": 0.521923,
        "banRate": 4.21791
      },
      {
        "key": "mel",
        "name": "流光镜影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Mel.png",
        "tier": 5,
        "rank": 39,
        "winRate": 46.4722,
        "pickRate": 0.549915,
        "banRate": 8.44424
      }
    ],
    "support": [
      {
        "key": "thresh",
        "name": "魂锁典狱长",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Thresh.png",
        "tier": 1,
        "rank": 1,
        "winRate": 51.6792,
        "pickRate": 15.1327,
        "banRate": 13.4102
      },
      {
        "key": "leona",
        "name": "曙光女神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Leona.png",
        "tier": 1,
        "rank": 2,
        "winRate": 52.0096,
        "pickRate": 8.35009,
        "banRate": 9.02711
      },
      {
        "key": "blitzcrank",
        "name": "蒸汽机器人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Blitzcrank.png",
        "tier": 1,
        "rank": 3,
        "winRate": 51.3877,
        "pickRate": 7.7544,
        "banRate": 14.965899999999998
      },
      {
        "key": "braum",
        "name": "弗雷尔卓德之心",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Braum.png",
        "tier": 2,
        "rank": 4,
        "winRate": 51.8627,
        "pickRate": 5.52998,
        "banRate": 6.79332
      },
      {
        "key": "nami",
        "name": "唤潮鲛姬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Nami.png",
        "tier": 2,
        "rank": 5,
        "winRate": 50.7209,
        "pickRate": 8.93178,
        "banRate": 1.1310799999999999
      },
      {
        "key": "rell",
        "name": "镕铁少女",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Rell.png",
        "tier": 2,
        "rank": 6,
        "winRate": 52.0952,
        "pickRate": 4.03564,
        "banRate": 1.431
      },
      {
        "key": "alistar",
        "name": "牛头酋长",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Alistar.png",
        "tier": 2,
        "rank": 7,
        "winRate": 51.208600000000004,
        "pickRate": 6.11078,
        "banRate": 2.1669
      },
      {
        "key": "lulu",
        "name": "仙灵女巫",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Lulu.png",
        "tier": 2,
        "rank": 8,
        "winRate": 49.627700000000004,
        "pickRate": 12.2353,
        "banRate": 14.1006
      },
      {
        "key": "janna",
        "name": "风暴之怒",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Janna.png",
        "tier": 2,
        "rank": 9,
        "winRate": 51.5477,
        "pickRate": 5.12192,
        "banRate": 1.31562
      },
      {
        "key": "seraphine",
        "name": "星籁歌姬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Seraphine.png",
        "tier": 2,
        "rank": 10,
        "winRate": 50.6859,
        "pickRate": 6.546,
        "banRate": 4.66846
      },
      {
        "key": "senna",
        "name": "涤魂圣枪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Senna.png",
        "tier": 2,
        "rank": 11,
        "winRate": 50.93919999999999,
        "pickRate": 5.67185,
        "banRate": 1.29715
      },
      {
        "key": "nautilus",
        "name": "深海泰坦",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Nautilus.png",
        "tier": 2,
        "rank": 12,
        "winRate": 49.4431,
        "pickRate": 10.2428,
        "banRate": 15.0078
      },
      {
        "key": "soraka",
        "name": "众星之子",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Soraka.png",
        "tier": 2,
        "rank": 13,
        "winRate": 51.0913,
        "pickRate": 4.77787,
        "banRate": 2.2541599999999997
      },
      {
        "key": "rakan",
        "name": "幻翎",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Rakan.png",
        "tier": 2,
        "rank": 14,
        "winRate": 51.065400000000004,
        "pickRate": 4.39485,
        "banRate": 0.38399300000000003
      },
      {
        "key": "milio",
        "name": "明烛",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Milio.png",
        "tier": 2,
        "rank": 15,
        "winRate": 50.2335,
        "pickRate": 6.493659999999999,
        "banRate": 4.40233
      },
      {
        "key": "zilean",
        "name": "时光守护者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Zilean.png",
        "tier": 2,
        "rank": 16,
        "winRate": 51.4481,
        "pickRate": 2.86388,
        "banRate": 1.82436
      },
      {
        "key": "velkoz",
        "name": "虚空之眼",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Velkoz.png",
        "tier": 2,
        "rank": 17,
        "winRate": 50.9415,
        "pickRate": 3.2753699999999997,
        "banRate": 1.99469
      },
      {
        "key": "sona",
        "name": "琴瑟仙女",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Sona.png",
        "tier": 2,
        "rank": 18,
        "winRate": 51.3945,
        "pickRate": 2.65409,
        "banRate": 0.212798
      },
      {
        "key": "pyke",
        "name": "血港鬼影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Pyke.png",
        "tier": 2,
        "rank": 19,
        "winRate": 49.3397,
        "pickRate": 5.96904,
        "banRate": 24.5087
      },
      {
        "key": "morgana",
        "name": "堕落天使",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Morgana.png",
        "tier": 3,
        "rank": 20,
        "winRate": 49.6523,
        "pickRate": 4.23212,
        "banRate": 17.4479
      },
      {
        "key": "lux",
        "name": "光辉女郎",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Lux.png",
        "tier": 3,
        "rank": 21,
        "winRate": 48.888999999999996,
        "pickRate": 6.38485,
        "banRate": 3.87927
      },
      {
        "key": "taric",
        "name": "瓦洛兰之盾",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Taric.png",
        "tier": 3,
        "rank": 22,
        "winRate": 52.1649,
        "pickRate": 1.25964,
        "banRate": 0.236934
      },
      {
        "key": "karma",
        "name": "天启者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Karma.png",
        "tier": 3,
        "rank": 23,
        "winRate": 48.6214,
        "pickRate": 7.31753,
        "banRate": 3.15584
      },
      {
        "key": "zyra",
        "name": "荆棘之兴",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Zyra.png",
        "tier": 3,
        "rank": 24,
        "winRate": 50.0579,
        "pickRate": 2.66685,
        "banRate": 4.04833
      },
      {
        "key": "poppy",
        "name": "圣锤之毅",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Poppy.png",
        "tier": 3,
        "rank": 25,
        "winRate": 50.78470000000001,
        "pickRate": 1.6960300000000001,
        "banRate": 3.36681
      },
      {
        "key": "maokai",
        "name": "扭曲树精",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Maokai.png",
        "tier": 3,
        "rank": 26,
        "winRate": 50.8896,
        "pickRate": 1.59628,
        "banRate": 0.167593
      },
      {
        "key": "bard",
        "name": "星界游神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Bard.png",
        "tier": 3,
        "rank": 27,
        "winRate": 48.8345,
        "pickRate": 4.37043,
        "banRate": 1.93505
      },
      {
        "key": "renata",
        "name": "炼金男爵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Renata.png",
        "tier": 4,
        "rank": 28,
        "winRate": 49.815599999999996,
        "pickRate": 2.3433800000000002,
        "banRate": 0.352986
      },
      {
        "key": "amumu",
        "name": "殇之木乃伊",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Amumu.png",
        "tier": 4,
        "rank": 29,
        "winRate": 51.6706,
        "pickRate": 0.763839,
        "banRate": 0.8943970000000001
      },
      {
        "key": "yuumi",
        "name": "魔法猫咪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Yuumi.png",
        "tier": 4,
        "rank": 30,
        "winRate": 47.607,
        "pickRate": 5.537389999999999,
        "banRate": 8.2456
      },
      {
        "key": "tahmkench",
        "name": "河流之王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/TahmKench.png",
        "tier": 4,
        "rank": 31,
        "winRate": 49.3644,
        "pickRate": 2.29364,
        "banRate": 2.2646699999999997
      },
      {
        "key": "brand",
        "name": "复仇焰魂",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Brand.png",
        "tier": 4,
        "rank": 32,
        "winRate": 49.2193,
        "pickRate": 2.3374800000000002,
        "banRate": 2.7440599999999997
      },
      {
        "key": "xerath",
        "name": "远古巫灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Xerath.png",
        "tier": 4,
        "rank": 33,
        "winRate": 48.5501,
        "pickRate": 2.8839099999999998,
        "banRate": 7.8748
      },
      {
        "key": "swain",
        "name": "诺克萨斯统领",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Swain.png",
        "tier": 4,
        "rank": 34,
        "winRate": 48.201,
        "pickRate": 2.74382,
        "banRate": 1.9071600000000002
      },
      {
        "key": "pantheon",
        "name": "不屈之枪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Pantheon.png",
        "tier": 4,
        "rank": 35,
        "winRate": 47.6227,
        "pickRate": 3.4716400000000003,
        "banRate": 3.59814
      },
      {
        "key": "galio",
        "name": "正义巨像",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Galio.png",
        "tier": 4,
        "rank": 36,
        "winRate": 50.370400000000004,
        "pickRate": 0.824279,
        "banRate": 1.7876699999999999
      },
      {
        "key": "neeko",
        "name": "万花通灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Neeko.png",
        "tier": 4,
        "rank": 37,
        "winRate": 48.794399999999996,
        "pickRate": 1.7157200000000001,
        "banRate": 0.701868
      },
      {
        "key": "elise",
        "name": "蜘蛛女皇",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Elise.png",
        "tier": 4,
        "rank": 38,
        "winRate": 50.143800000000006,
        "pickRate": 0.76329,
        "banRate": 2.3336
      },
      {
        "key": "hwei",
        "name": "异画师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Hwei.png",
        "tier": 4,
        "rank": 39,
        "winRate": 50.458499999999994,
        "pickRate": 0.64337,
        "banRate": 2.23496
      },
      {
        "key": "leblanc",
        "name": "诡术妖姬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Leblanc.png",
        "tier": 5,
        "rank": 40,
        "winRate": 49.094500000000004,
        "pickRate": 0.844723,
        "banRate": 17.278
      },
      {
        "key": "shaco",
        "name": "恶魔小丑",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Shaco.png",
        "tier": 5,
        "rank": 41,
        "winRate": 48.2719,
        "pickRate": 1.185,
        "banRate": 16.8683
      },
      {
        "key": "shen",
        "name": "暮光之眼",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Shen.png",
        "tier": 5,
        "rank": 42,
        "winRate": 48.409400000000005,
        "pickRate": 0.8151550000000001,
        "banRate": 0.719186
      },
      {
        "key": "zoe",
        "name": "暮光星灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Zoe.png",
        "tier": 5,
        "rank": 43,
        "winRate": 48.0734,
        "pickRate": 0.8635210000000001,
        "banRate": 3.37847
      },
      {
        "key": "sylas",
        "name": "解脱者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Sylas.png",
        "tier": 5,
        "rank": 44,
        "winRate": 46.862700000000004,
        "pickRate": 1.26938,
        "banRate": 17.0368
      },
      {
        "key": "camille",
        "name": "青钢影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Camille.png",
        "tier": 5,
        "rank": 45,
        "winRate": 46.7275,
        "pickRate": 1.10583,
        "banRate": 1.8781200000000002
      },
      {
        "key": "ashe",
        "name": "寒冰射手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Ashe.png",
        "tier": 5,
        "rank": 46,
        "winRate": 44.919,
        "pickRate": 0.7838029999999999,
        "banRate": 1.49037
      },
      {
        "key": "mel",
        "name": "流光镜影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Mel.png",
        "tier": 5,
        "rank": 47,
        "winRate": 42.6418,
        "pickRate": 0.532368,
        "banRate": 8.38536
      }
    ]
  }
};
