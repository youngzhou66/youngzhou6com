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
  "updatedAt": "2026-11-03T09:06:23.761Z",
  "positions": {
    "top": [
      {
        "key": "malphite",
        "name": "熔岩巨兽",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Malphite.png",
        "tier": 1,
        "rank": 1,
        "winRate": 51.5409,
        "pickRate": 7.025240000000001,
        "banRate": 18.2378
      },
      {
        "key": "darius",
        "name": "诺克萨斯之手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Darius.png",
        "tier": 1,
        "rank": 2,
        "winRate": 50.93,
        "pickRate": 7.58615,
        "banRate": 14.354
      },
      {
        "key": "garen",
        "name": "德玛西亚之力",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Garen.png",
        "tier": 1,
        "rank": 3,
        "winRate": 50.898900000000005,
        "pickRate": 6.22244,
        "banRate": 4.49641
      },
      {
        "key": "ornn",
        "name": "山隐之焰",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Ornn.png",
        "tier": 1,
        "rank": 4,
        "winRate": 51.721399999999996,
        "pickRate": 3.98164,
        "banRate": 0.601612
      },
      {
        "key": "sett",
        "name": "腕豪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Sett.png",
        "tier": 1,
        "rank": 5,
        "winRate": 50.434400000000004,
        "pickRate": 6.291620000000001,
        "banRate": 2.83484
      },
      {
        "key": "shen",
        "name": "暮光之眼",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Shen.png",
        "tier": 1,
        "rank": 6,
        "winRate": 51.457699999999996,
        "pickRate": 3.72999,
        "banRate": 0.7564190000000001
      },
      {
        "key": "gangplank",
        "name": "海洋之灾",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Gangplank.png",
        "tier": 1,
        "rank": 7,
        "winRate": 50.66929999999999,
        "pickRate": 5.10616,
        "banRate": 8.89748
      },
      {
        "key": "aatrox",
        "name": "暗裔剑魔",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Aatrox.png",
        "tier": 2,
        "rank": 8,
        "winRate": 50.0158,
        "pickRate": 6.37773,
        "banRate": 7.18216
      },
      {
        "key": "camille",
        "name": "青钢影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Camille.png",
        "tier": 2,
        "rank": 9,
        "winRate": 50.754,
        "pickRate": 4.4135,
        "banRate": 1.91098
      },
      {
        "key": "sion",
        "name": "亡灵战神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Sion.png",
        "tier": 2,
        "rank": 10,
        "winRate": 51.056999999999995,
        "pickRate": 3.78239,
        "banRate": 0.705474
      },
      {
        "key": "mordekaiser",
        "name": "铁铠冥魂",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Mordekaiser.png",
        "tier": 2,
        "rank": 11,
        "winRate": 50.254,
        "pickRate": 5.3911,
        "banRate": 8.49469
      },
      {
        "key": "renekton",
        "name": "荒漠屠夫",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Renekton.png",
        "tier": 2,
        "rank": 12,
        "winRate": 50.0522,
        "pickRate": 5.8543400000000005,
        "banRate": 4.3117
      },
      {
        "key": "yone",
        "name": "封魔剑魂",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Yone.png",
        "tier": 2,
        "rank": 13,
        "winRate": 49.0577,
        "pickRate": 8.09215,
        "banRate": 15.099000000000002
      },
      {
        "key": "teemo",
        "name": "迅捷斥候",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Teemo.png",
        "tier": 2,
        "rank": 14,
        "winRate": 50.7691,
        "pickRate": 3.94252,
        "banRate": 6.77735
      },
      {
        "key": "fiora",
        "name": "无双剑姬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Fiora.png",
        "tier": 2,
        "rank": 15,
        "winRate": 50.5135,
        "pickRate": 4.46406,
        "banRate": 6.21165
      },
      {
        "key": "nasus",
        "name": "沙漠死神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Nasus.png",
        "tier": 2,
        "rank": 16,
        "winRate": 50.7223,
        "pickRate": 3.7526200000000003,
        "banRate": 11.3684
      },
      {
        "key": "irelia",
        "name": "刀锋舞者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Irelia.png",
        "tier": 2,
        "rank": 17,
        "winRate": 50.2487,
        "pickRate": 4.55841,
        "banRate": 12.812899999999999
      },
      {
        "key": "singed",
        "name": "炼金术士",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Singed.png",
        "tier": 2,
        "rank": 18,
        "winRate": 51.6308,
        "pickRate": 2.16363,
        "banRate": 0.673194
      },
      {
        "key": "kayle",
        "name": "正义天使",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Kayle.png",
        "tier": 3,
        "rank": 19,
        "winRate": 51.4279,
        "pickRate": 2.1881999999999997,
        "banRate": 1.3322
      },
      {
        "key": "jax",
        "name": "武器大师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Jax.png",
        "tier": 3,
        "rank": 20,
        "winRate": 49.2327,
        "pickRate": 5.97752,
        "banRate": 10.0414
      },
      {
        "key": "chogath",
        "name": "虚空恐惧",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Chogath.png",
        "tier": 3,
        "rank": 21,
        "winRate": 50.4769,
        "pickRate": 2.99222,
        "banRate": 8.37587
      },
      {
        "key": "yasuo",
        "name": "疾风剑豪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Yasuo.png",
        "tier": 3,
        "rank": 22,
        "winRate": 49.5078,
        "pickRate": 3.6200499999999995,
        "banRate": 26.21
      },
      {
        "key": "warwick",
        "name": "祖安怒兽",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Warwick.png",
        "tier": 3,
        "rank": 23,
        "winRate": 51.9664,
        "pickRate": 1.41172,
        "banRate": 1.6172700000000002
      },
      {
        "key": "pantheon",
        "name": "不屈之枪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Pantheon.png",
        "tier": 3,
        "rank": 24,
        "winRate": 49.838300000000004,
        "pickRate": 4.0192,
        "banRate": 3.5176399999999997
      },
      {
        "key": "tryndamere",
        "name": "蛮族之王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Tryndamere.png",
        "tier": 3,
        "rank": 25,
        "winRate": 50.471900000000005,
        "pickRate": 3.00625,
        "banRate": 2.88069
      },
      {
        "key": "zaahen",
        "name": "不落魔锋",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Zaahen.png",
        "tier": 3,
        "rank": 26,
        "winRate": 50.4784,
        "pickRate": 2.79433,
        "banRate": 1.10382
      },
      {
        "key": "gwen",
        "name": "灵罗娃娃",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Gwen.png",
        "tier": 3,
        "rank": 27,
        "winRate": 50.6412,
        "pickRate": 2.49069,
        "banRate": 3.3296399999999995
      },
      {
        "key": "urgot",
        "name": "无畏战车",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Urgot.png",
        "tier": 3,
        "rank": 28,
        "winRate": 50.7818,
        "pickRate": 2.36817,
        "banRate": 0.875514
      },
      {
        "key": "drmundo",
        "name": "祖安狂人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/DrMundo.png",
        "tier": 3,
        "rank": 29,
        "winRate": 50.0514,
        "pickRate": 3.35233,
        "banRate": 2.28418
      },
      {
        "key": "illaoi",
        "name": "海兽祭司",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Illaoi.png",
        "tier": 3,
        "rank": 30,
        "winRate": 50.5422,
        "pickRate": 2.5372700000000004,
        "banRate": 5.40506
      },
      {
        "key": "olaf",
        "name": "狂战士",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Olaf.png",
        "tier": 3,
        "rank": 31,
        "winRate": 50.152699999999996,
        "pickRate": 2.86056,
        "banRate": 3.6333900000000003
      },
      {
        "key": "kled",
        "name": "暴怒骑士",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Kled.png",
        "tier": 3,
        "rank": 32,
        "winRate": 51.1369,
        "pickRate": 1.6933900000000002,
        "banRate": 0.9551590000000001
      },
      {
        "key": "akali",
        "name": "离群之刺",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Akali.png",
        "tier": 4,
        "rank": 33,
        "winRate": 49.2526,
        "pickRate": 3.28631,
        "banRate": 17.2936
      },
      {
        "key": "quinn",
        "name": "德玛西亚之翼",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Quinn.png",
        "tier": 4,
        "rank": 34,
        "winRate": 52.201600000000006,
        "pickRate": 0.8492970000000001,
        "banRate": 0.774672
      },
      {
        "key": "poppy",
        "name": "圣锤之毅",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Poppy.png",
        "tier": 4,
        "rank": 35,
        "winRate": 51.90050000000001,
        "pickRate": 0.9201950000000001,
        "banRate": 3.2862299999999998
      },
      {
        "key": "gragas",
        "name": "酒桶",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Gragas.png",
        "tier": 4,
        "rank": 36,
        "winRate": 49.9819,
        "pickRate": 2.49844,
        "banRate": 0.8116530000000001
      },
      {
        "key": "gnar",
        "name": "迷失之牙",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Gnar.png",
        "tier": 4,
        "rank": 37,
        "winRate": 49.113099999999996,
        "pickRate": 3.53001,
        "banRate": 1.22778
      },
      {
        "key": "riven",
        "name": "放逐之刃",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Riven.png",
        "tier": 4,
        "rank": 38,
        "winRate": 49.9595,
        "pickRate": 2.27746,
        "banRate": 1.4548800000000002
      },
      {
        "key": "tahmkench",
        "name": "河流之王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/TahmKench.png",
        "tier": 4,
        "rank": 39,
        "winRate": 50.1648,
        "pickRate": 1.7668300000000001,
        "banRate": 2.26942
      },
      {
        "key": "volibear",
        "name": "不灭狂雷",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Volibear.png",
        "tier": 4,
        "rank": 40,
        "winRate": 48.5969,
        "pickRate": 3.88695,
        "banRate": 2.08864
      },
      {
        "key": "yorick",
        "name": "牧魂人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Yorick.png",
        "tier": 4,
        "rank": 41,
        "winRate": 49.132799999999996,
        "pickRate": 2.74025,
        "banRate": 5.5732099999999996
      },
      {
        "key": "jayce",
        "name": "未来守护者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Jayce.png",
        "tier": 4,
        "rank": 42,
        "winRate": 47.5533,
        "pickRate": 5.7711,
        "banRate": 7.04857
      },
      {
        "key": "zac",
        "name": "生化魔人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Zac.png",
        "tier": 4,
        "rank": 43,
        "winRate": 52.4166,
        "pickRate": 0.5098980000000001,
        "banRate": 1.05871
      },
      {
        "key": "monkeyking",
        "name": "齐天大圣",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/MonkeyKing.png",
        "tier": 4,
        "rank": 44,
        "winRate": 50.902899999999995,
        "pickRate": 0.928724,
        "banRate": 6.010660000000001
      },
      {
        "key": "kennen",
        "name": "狂暴之心",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Kennen.png",
        "tier": 4,
        "rank": 45,
        "winRate": 49.6151,
        "pickRate": 1.86434,
        "banRate": 1.34165
      },
      {
        "key": "anivia",
        "name": "冰晶凤凰",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Anivia.png",
        "tier": 4,
        "rank": 46,
        "winRate": 51.334999999999994,
        "pickRate": 0.732556,
        "banRate": 2.2422299999999997
      },
      {
        "key": "heimerdinger",
        "name": "大发明家",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Heimerdinger.png",
        "tier": 4,
        "rank": 47,
        "winRate": 50.2568,
        "pickRate": 1.21367,
        "banRate": 2.05395
      },
      {
        "key": "sylas",
        "name": "解脱者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Sylas.png",
        "tier": 4,
        "rank": 48,
        "winRate": 49.693599999999996,
        "pickRate": 1.17106,
        "banRate": 17.0273
      },
      {
        "key": "ambessa",
        "name": "铁血狼母",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Ambessa.png",
        "tier": 4,
        "rank": 49,
        "winRate": 47.679300000000005,
        "pickRate": 4.06041,
        "banRate": 4.72601
      },
      {
        "key": "vladimir",
        "name": "猩红收割者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Vladimir.png",
        "tier": 4,
        "rank": 50,
        "winRate": 49.5415,
        "pickRate": 1.31007,
        "banRate": 6.500730000000001
      },
      {
        "key": "lissandra",
        "name": "冰霜女巫",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Lissandra.png",
        "tier": 4,
        "rank": 51,
        "winRate": 51.2623,
        "pickRate": 0.527859,
        "banRate": 4.14265
      },
      {
        "key": "aurora",
        "name": "双界灵兔",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Aurora.png",
        "tier": 4,
        "rank": 52,
        "winRate": 51.0401,
        "pickRate": 0.547992,
        "banRate": 1.25046
      },
      {
        "key": "trundle",
        "name": "巨魔之王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Trundle.png",
        "tier": 4,
        "rank": 53,
        "winRate": 48.8542,
        "pickRate": 1.69454,
        "banRate": 0.426508
      },
      {
        "key": "vayne",
        "name": "暗夜猎手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Vayne.png",
        "tier": 5,
        "rank": 54,
        "winRate": 48.586400000000005,
        "pickRate": 1.23134,
        "banRate": 3.7819899999999995
      },
      {
        "key": "ksante",
        "name": "纳祖芒荣耀",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/KSante.png",
        "tier": 5,
        "rank": 55,
        "winRate": 46.2552,
        "pickRate": 3.86752,
        "banRate": 2.4557200000000003
      },
      {
        "key": "malzahar",
        "name": "虚空先知",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Malzahar.png",
        "tier": 5,
        "rank": 56,
        "winRate": 49.722899999999996,
        "pickRate": 0.5549219999999999,
        "banRate": 8.81212
      },
      {
        "key": "swain",
        "name": "诺克萨斯统领",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Swain.png",
        "tier": 5,
        "rank": 57,
        "winRate": 49.6393,
        "pickRate": 0.5456960000000001,
        "banRate": 1.83306
      },
      {
        "key": "ryze",
        "name": "符文法师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Ryze.png",
        "tier": 5,
        "rank": 58,
        "winRate": 48.9082,
        "pickRate": 0.585881,
        "banRate": 0.416143
      },
      {
        "key": "rumble",
        "name": "机械公敌",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Rumble.png",
        "tier": 5,
        "rank": 59,
        "winRate": 46.5892,
        "pickRate": 1.59534,
        "banRate": 0.552651
      },
      {
        "key": "masteryi",
        "name": "无极剑圣",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/MasterYi.png",
        "tier": 5,
        "rank": 60,
        "winRate": 48.2142,
        "pickRate": 0.552216,
        "banRate": 14.8817
      },
      {
        "key": "udyr",
        "name": "兽灵行者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Udyr.png",
        "tier": 5,
        "rank": 61,
        "winRate": 48.2123,
        "pickRate": 0.55853,
        "banRate": 0.94208
      },
      {
        "key": "varus",
        "name": "惩戒之箭",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Varus.png",
        "tier": 5,
        "rank": 62,
        "winRate": 47.409099999999995,
        "pickRate": 0.674206,
        "banRate": 1.03421
      }
    ],
    "jungle": [
      {
        "key": "monkeyking",
        "name": "齐天大圣",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/MonkeyKing.png",
        "tier": 1,
        "rank": 1,
        "winRate": 51.80329999999999,
        "pickRate": 6.44106,
        "banRate": 6.1494
      },
      {
        "key": "chogath",
        "name": "虚空恐惧",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Chogath.png",
        "tier": 1,
        "rank": 2,
        "winRate": 51.721799999999995,
        "pickRate": 5.69146,
        "banRate": 8.39348
      },
      {
        "key": "lillia",
        "name": "含羞蓓蕾",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Lillia.png",
        "tier": 1,
        "rank": 3,
        "winRate": 51.784600000000005,
        "pickRate": 5.20515,
        "banRate": 5.1133
      },
      {
        "key": "masteryi",
        "name": "无极剑圣",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/MasterYi.png",
        "tier": 2,
        "rank": 4,
        "winRate": 50.6603,
        "pickRate": 6.0496099999999995,
        "banRate": 15.9826
      },
      {
        "key": "briar",
        "name": "狂厄蔷薇",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Briar.png",
        "tier": 2,
        "rank": 5,
        "winRate": 51.434599999999996,
        "pickRate": 4.26794,
        "banRate": 8.614370000000001
      },
      {
        "key": "kayn",
        "name": "影流之镰",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Kayn.png",
        "tier": 2,
        "rank": 6,
        "winRate": 49.9396,
        "pickRate": 7.3341199999999995,
        "banRate": 5.78203
      },
      {
        "key": "viego",
        "name": "破败之王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Viego.png",
        "tier": 2,
        "rank": 7,
        "winRate": 49.635600000000004,
        "pickRate": 8.24061,
        "banRate": 6.732620000000001
      },
      {
        "key": "jarvaniv",
        "name": "德玛西亚皇子",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/JarvanIV.png",
        "tier": 2,
        "rank": 8,
        "winRate": 49.703199999999995,
        "pickRate": 8.17364,
        "banRate": 1.59616
      },
      {
        "key": "shyvana",
        "name": "龙血武姬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Shyvana.png",
        "tier": 2,
        "rank": 9,
        "winRate": 51.298,
        "pickRate": 3.84173,
        "banRate": 4.574339999999999
      },
      {
        "key": "sylas",
        "name": "解脱者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Sylas.png",
        "tier": 2,
        "rank": 10,
        "winRate": 49.5865,
        "pickRate": 6.32998,
        "banRate": 17.3519
      },
      {
        "key": "ekko",
        "name": "时间刺客",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Ekko.png",
        "tier": 2,
        "rank": 11,
        "winRate": 50.441100000000006,
        "pickRate": 4.92661,
        "banRate": 2.8834
      },
      {
        "key": "shaco",
        "name": "恶魔小丑",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Shaco.png",
        "tier": 2,
        "rank": 12,
        "winRate": 50.5693,
        "pickRate": 4.3116,
        "banRate": 17.3946
      },
      {
        "key": "khazix",
        "name": "虚空掠夺者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Khazix.png",
        "tier": 2,
        "rank": 13,
        "winRate": 49.8018,
        "pickRate": 6.7439100000000005,
        "banRate": 4.3983
      },
      {
        "key": "talon",
        "name": "刀锋之影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Talon.png",
        "tier": 2,
        "rank": 14,
        "winRate": 50.073299999999996,
        "pickRate": 5.34172,
        "banRate": 9.885729999999999
      },
      {
        "key": "zyra",
        "name": "荆棘之兴",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Zyra.png",
        "tier": 3,
        "rank": 15,
        "winRate": 51.9918,
        "pickRate": 2.06711,
        "banRate": 4.229299999999999
      },
      {
        "key": "elise",
        "name": "蜘蛛女皇",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Elise.png",
        "tier": 3,
        "rank": 16,
        "winRate": 51.0534,
        "pickRate": 3.2811399999999997,
        "banRate": 2.3808599999999998
      },
      {
        "key": "belveth",
        "name": "虚空女皇",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Belveth.png",
        "tier": 3,
        "rank": 17,
        "winRate": 51.6046,
        "pickRate": 2.53286,
        "banRate": 3.88687
      },
      {
        "key": "graves",
        "name": "法外狂徒",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Graves.png",
        "tier": 3,
        "rank": 18,
        "winRate": 49.0858,
        "pickRate": 7.55928,
        "banRate": 9.43831
      },
      {
        "key": "leesin",
        "name": "盲僧",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/LeeSin.png",
        "tier": 3,
        "rank": 19,
        "winRate": 47.7551,
        "pickRate": 12.5155,
        "banRate": 14.8887
      },
      {
        "key": "warwick",
        "name": "祖安怒兽",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Warwick.png",
        "tier": 3,
        "rank": 20,
        "winRate": 51.2028,
        "pickRate": 2.87175,
        "banRate": 1.6408099999999999
      },
      {
        "key": "zac",
        "name": "生化魔人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Zac.png",
        "tier": 3,
        "rank": 21,
        "winRate": 51.3134,
        "pickRate": 2.61753,
        "banRate": 1.1139700000000001
      },
      {
        "key": "rammus",
        "name": "披甲龙龟",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Rammus.png",
        "tier": 3,
        "rank": 22,
        "winRate": 51.914899999999996,
        "pickRate": 1.6898199999999999,
        "banRate": 4.252870000000001
      },
      {
        "key": "sejuani",
        "name": "北地之怒",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Sejuani.png",
        "tier": 3,
        "rank": 23,
        "winRate": 51.3811,
        "pickRate": 2.16712,
        "banRate": 0.240345
      },
      {
        "key": "xinzhao",
        "name": "德邦总管",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/XinZhao.png",
        "tier": 3,
        "rank": 24,
        "winRate": 50.3386,
        "pickRate": 3.4401599999999997,
        "banRate": 0.821063
      },
      {
        "key": "diana",
        "name": "皎月女神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Diana.png",
        "tier": 3,
        "rank": 25,
        "winRate": 50.1829,
        "pickRate": 3.49158,
        "banRate": 3.4981
      },
      {
        "key": "hecarim",
        "name": "战争之影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Hecarim.png",
        "tier": 3,
        "rank": 26,
        "winRate": 49.250699999999995,
        "pickRate": 5.33699,
        "banRate": 7.90021
      },
      {
        "key": "taliyah",
        "name": "岩雀",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Taliyah.png",
        "tier": 3,
        "rank": 27,
        "winRate": 51.397400000000005,
        "pickRate": 1.99884,
        "banRate": 0.725784
      },
      {
        "key": "evelynn",
        "name": "痛苦之拥",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Evelynn.png",
        "tier": 3,
        "rank": 28,
        "winRate": 50.7728,
        "pickRate": 2.6929000000000003,
        "banRate": 2.2126099999999997
      },
      {
        "key": "udyr",
        "name": "兽灵行者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Udyr.png",
        "tier": 3,
        "rank": 29,
        "winRate": 51.417,
        "pickRate": 1.82999,
        "banRate": 0.967618
      },
      {
        "key": "nunu",
        "name": "雪原双子",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Nunu.png",
        "tier": 3,
        "rank": 30,
        "winRate": 51.090500000000006,
        "pickRate": 2.1142000000000003,
        "banRate": 0.5126539999999999
      },
      {
        "key": "nidalee",
        "name": "狂野女猎手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Nidalee.png",
        "tier": 3,
        "rank": 31,
        "winRate": 50.436899999999994,
        "pickRate": 2.71779,
        "banRate": 2.51993
      },
      {
        "key": "reksai",
        "name": "虚空遁地兽",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/RekSai.png",
        "tier": 3,
        "rank": 32,
        "winRate": 51.8409,
        "pickRate": 1.36983,
        "banRate": 0.574736
      },
      {
        "key": "fiddlesticks",
        "name": "远古恐惧",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Fiddlesticks.png",
        "tier": 3,
        "rank": 33,
        "winRate": 51.0053,
        "pickRate": 1.9482800000000002,
        "banRate": 1.19558
      },
      {
        "key": "ivern",
        "name": "翠神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Ivern.png",
        "tier": 3,
        "rank": 34,
        "winRate": 52.2278,
        "pickRate": 1.08248,
        "banRate": 0.337603
      },
      {
        "key": "kindred",
        "name": "永猎双子",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Kindred.png",
        "tier": 3,
        "rank": 35,
        "winRate": 50.2873,
        "pickRate": 2.5782800000000003,
        "banRate": 1.87207
      },
      {
        "key": "vi",
        "name": "皮城执法官",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Vi.png",
        "tier": 3,
        "rank": 36,
        "winRate": 48.9587,
        "pickRate": 4.6651299999999996,
        "banRate": 1.40486
      },
      {
        "key": "darius",
        "name": "诺克萨斯之手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Darius.png",
        "tier": 3,
        "rank": 37,
        "winRate": 51.3691,
        "pickRate": 1.24284,
        "banRate": 14.2184
      },
      {
        "key": "amumu",
        "name": "殇之木乃伊",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Amumu.png",
        "tier": 3,
        "rank": 38,
        "winRate": 50.6628,
        "pickRate": 1.94245,
        "banRate": 0.9539070000000001
      },
      {
        "key": "naafiri",
        "name": "百裂冥犬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Naafiri.png",
        "tier": 4,
        "rank": 39,
        "winRate": 49.7874,
        "pickRate": 2.57146,
        "banRate": 7.80038
      },
      {
        "key": "nocturne",
        "name": "永恒梦魇",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Nocturne.png",
        "tier": 4,
        "rank": 40,
        "winRate": 48.6515,
        "pickRate": 4.16829,
        "banRate": 8.64921
      },
      {
        "key": "rengar",
        "name": "傲之追猎者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Rengar.png",
        "tier": 4,
        "rank": 41,
        "winRate": 48.41,
        "pickRate": 4.01131,
        "banRate": 7.4527399999999995
      },
      {
        "key": "skarner",
        "name": "上古领主",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Skarner.png",
        "tier": 4,
        "rank": 42,
        "winRate": 51.4209,
        "pickRate": 0.9749580000000001,
        "banRate": 0.232836
      },
      {
        "key": "aatrox",
        "name": "暗裔剑魔",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Aatrox.png",
        "tier": 4,
        "rank": 43,
        "winRate": 50.70249999999999,
        "pickRate": 0.9235840000000001,
        "banRate": 7.0082699999999996
      },
      {
        "key": "gwen",
        "name": "灵罗娃娃",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Gwen.png",
        "tier": 4,
        "rank": 44,
        "winRate": 50.821600000000004,
        "pickRate": 0.9237479999999999,
        "banRate": 3.29116
      },
      {
        "key": "gragas",
        "name": "酒桶",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Gragas.png",
        "tier": 4,
        "rank": 45,
        "winRate": 51.2104,
        "pickRate": 0.773707,
        "banRate": 0.780365
      },
      {
        "key": "trundle",
        "name": "巨魔之王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Trundle.png",
        "tier": 4,
        "rank": 46,
        "winRate": 50.892,
        "pickRate": 0.770851,
        "banRate": 0.414151
      },
      {
        "key": "qiyana",
        "name": "元素女皇",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Qiyana.png",
        "tier": 4,
        "rank": 47,
        "winRate": 45.6869,
        "pickRate": 6.99388,
        "banRate": 15.3811
      },
      {
        "key": "karthus",
        "name": "死亡颂唱者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Karthus.png",
        "tier": 4,
        "rank": 48,
        "winRate": 49.4646,
        "pickRate": 1.36816,
        "banRate": 0.959987
      },
      {
        "key": "zed",
        "name": "影流之主",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Zed.png",
        "tier": 4,
        "rank": 49,
        "winRate": 47.224,
        "pickRate": 2.61504,
        "banRate": 23.8694
      },
      {
        "key": "volibear",
        "name": "不灭狂雷",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Volibear.png",
        "tier": 5,
        "rank": 50,
        "winRate": 49.6449,
        "pickRate": 0.9939730000000001,
        "banRate": 2.0478199999999998
      },
      {
        "key": "quinn",
        "name": "德玛西亚之翼",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Quinn.png",
        "tier": 5,
        "rank": 51,
        "winRate": 49.3628,
        "pickRate": 1.08868,
        "banRate": 0.7789739999999999
      },
      {
        "key": "fizz",
        "name": "潮汐海灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Fizz.png",
        "tier": 5,
        "rank": 52,
        "winRate": 50.33,
        "pickRate": 0.6182799999999999,
        "banRate": 6.61351
      },
      {
        "key": "jax",
        "name": "武器大师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Jax.png",
        "tier": 5,
        "rank": 53,
        "winRate": 48.8615,
        "pickRate": 0.858418,
        "banRate": 9.87784
      },
      {
        "key": "malphite",
        "name": "熔岩巨兽",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Malphite.png",
        "tier": 5,
        "rank": 54,
        "winRate": 48.6754,
        "pickRate": 0.8317730000000001,
        "banRate": 17.7812
      },
      {
        "key": "jayce",
        "name": "未来守护者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Jayce.png",
        "tier": 5,
        "rank": 55,
        "winRate": 47.0727,
        "pickRate": 1.93482,
        "banRate": 7.012989999999999
      },
      {
        "key": "pantheon",
        "name": "不屈之枪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Pantheon.png",
        "tier": 5,
        "rank": 56,
        "winRate": 48.0415,
        "pickRate": 0.9834050000000001,
        "banRate": 3.41573
      },
      {
        "key": "teemo",
        "name": "迅捷斥候",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Teemo.png",
        "tier": 5,
        "rank": 57,
        "winRate": 48.8684,
        "pickRate": 0.57874,
        "banRate": 6.409009999999999
      },
      {
        "key": "locke",
        "name": "灰烬驱魔人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Locke.png",
        "tier": 5,
        "rank": 58,
        "winRate": 46.9207,
        "pickRate": 0.901754,
        "banRate": 32.8061
      },
      {
        "key": "ambessa",
        "name": "铁血狼母",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Ambessa.png",
        "tier": 5,
        "rank": 59,
        "winRate": 47.1252,
        "pickRate": 0.683446,
        "banRate": 4.5682100000000005
      }
    ],
    "mid": [
      {
        "key": "ahri",
        "name": "九尾妖狐",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Ahri.png",
        "tier": 1,
        "rank": 1,
        "winRate": 51.334900000000005,
        "pickRate": 9.99302,
        "banRate": 3.2886800000000003
      },
      {
        "key": "yasuo",
        "name": "疾风剑豪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Yasuo.png",
        "tier": 1,
        "rank": 2,
        "winRate": 50.2247,
        "pickRate": 9.06162,
        "banRate": 26.2924
      },
      {
        "key": "ekko",
        "name": "时间刺客",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Ekko.png",
        "tier": 2,
        "rank": 3,
        "winRate": 51.471999999999994,
        "pickRate": 5.101979999999999,
        "banRate": 2.88444
      },
      {
        "key": "katarina",
        "name": "不祥之刃",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Katarina.png",
        "tier": 2,
        "rank": 4,
        "winRate": 50.733200000000004,
        "pickRate": 6.49435,
        "banRate": 12.2013
      },
      {
        "key": "lissandra",
        "name": "冰霜女巫",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Lissandra.png",
        "tier": 2,
        "rank": 5,
        "winRate": 51.1306,
        "pickRate": 5.470470000000001,
        "banRate": 4.38265
      },
      {
        "key": "twistedfate",
        "name": "卡牌大师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/TwistedFate.png",
        "tier": 2,
        "rank": 6,
        "winRate": 51.274,
        "pickRate": 4.97743,
        "banRate": 1.42417
      },
      {
        "key": "vex",
        "name": "愁云使者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Vex.png",
        "tier": 2,
        "rank": 7,
        "winRate": 52.097899999999996,
        "pickRate": 3.0496700000000003,
        "banRate": 4.37798
      },
      {
        "key": "xerath",
        "name": "远古巫灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Xerath.png",
        "tier": 2,
        "rank": 8,
        "winRate": 51.3569,
        "pickRate": 4.15276,
        "banRate": 7.86105
      },
      {
        "key": "fizz",
        "name": "潮汐海灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Fizz.png",
        "tier": 2,
        "rank": 9,
        "winRate": 51.0827,
        "pickRate": 4.9398,
        "banRate": 7.002619999999999
      },
      {
        "key": "leblanc",
        "name": "诡术妖姬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Leblanc.png",
        "tier": 2,
        "rank": 10,
        "winRate": 50.6522,
        "pickRate": 5.5492300000000006,
        "banRate": 17.9288
      },
      {
        "key": "vladimir",
        "name": "猩红收割者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Vladimir.png",
        "tier": 2,
        "rank": 11,
        "winRate": 51.276900000000005,
        "pickRate": 4.14594,
        "banRate": 6.55414
      },
      {
        "key": "yone",
        "name": "封魔剑魂",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Yone.png",
        "tier": 2,
        "rank": 12,
        "winRate": 49.7948,
        "pickRate": 7.92492,
        "banRate": 15.1018
      },
      {
        "key": "syndra",
        "name": "暗黑元首",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Syndra.png",
        "tier": 2,
        "rank": 13,
        "winRate": 49.757,
        "pickRate": 8.71249,
        "banRate": 8.12591
      },
      {
        "key": "zed",
        "name": "影流之主",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Zed.png",
        "tier": 2,
        "rank": 14,
        "winRate": 49.553399999999996,
        "pickRate": 8.14999,
        "banRate": 24.043300000000002
      },
      {
        "key": "lux",
        "name": "光辉女郎",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Lux.png",
        "tier": 2,
        "rank": 15,
        "winRate": 51.045399999999994,
        "pickRate": 3.9686899999999996,
        "banRate": 3.90906
      },
      {
        "key": "locke",
        "name": "灰烬驱魔人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Locke.png",
        "tier": 2,
        "rank": 16,
        "winRate": 49.4811,
        "pickRate": 7.12774,
        "banRate": 33.5338
      },
      {
        "key": "diana",
        "name": "皎月女神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Diana.png",
        "tier": 3,
        "rank": 17,
        "winRate": 50.8078,
        "pickRate": 3.46765,
        "banRate": 3.4961800000000003
      },
      {
        "key": "hwei",
        "name": "异画师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Hwei.png",
        "tier": 3,
        "rank": 18,
        "winRate": 50.792,
        "pickRate": 3.5676,
        "banRate": 2.34732
      },
      {
        "key": "malzahar",
        "name": "虚空先知",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Malzahar.png",
        "tier": 3,
        "rank": 19,
        "winRate": 49.8801,
        "pickRate": 5.11327,
        "banRate": 9.24554
      },
      {
        "key": "aurora",
        "name": "双界灵兔",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Aurora.png",
        "tier": 3,
        "rank": 20,
        "winRate": 50.974399999999996,
        "pickRate": 2.57263,
        "banRate": 1.31844
      },
      {
        "key": "akali",
        "name": "离群之刺",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Akali.png",
        "tier": 3,
        "rank": 21,
        "winRate": 48.640299999999996,
        "pickRate": 7.57462,
        "banRate": 17.3455
      },
      {
        "key": "kassadin",
        "name": "虚空行者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Kassadin.png",
        "tier": 3,
        "rank": 22,
        "winRate": 50.6013,
        "pickRate": 2.97758,
        "banRate": 2.6468499999999997
      },
      {
        "key": "sylas",
        "name": "解脱者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Sylas.png",
        "tier": 3,
        "rank": 23,
        "winRate": 48.635400000000004,
        "pickRate": 6.745850000000001,
        "banRate": 17.3488
      },
      {
        "key": "veigar",
        "name": "邪恶小法师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Veigar.png",
        "tier": 3,
        "rank": 24,
        "winRate": 50.3695,
        "pickRate": 3.15352,
        "banRate": 1.03544
      },
      {
        "key": "zoe",
        "name": "暮光星灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Zoe.png",
        "tier": 3,
        "rank": 25,
        "winRate": 50.486799999999995,
        "pickRate": 2.81048,
        "banRate": 3.4431599999999998
      },
      {
        "key": "gwen",
        "name": "灵罗娃娃",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Gwen.png",
        "tier": 3,
        "rank": 26,
        "winRate": 53.445100000000004,
        "pickRate": 0.510823,
        "banRate": 3.14635
      },
      {
        "key": "anivia",
        "name": "冰晶凤凰",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Anivia.png",
        "tier": 3,
        "rank": 27,
        "winRate": 50.639,
        "pickRate": 2.39839,
        "banRate": 2.31592
      },
      {
        "key": "velkoz",
        "name": "虚空之眼",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Velkoz.png",
        "tier": 3,
        "rank": 28,
        "winRate": 51.878,
        "pickRate": 1.1370200000000001,
        "banRate": 1.9851899999999998
      },
      {
        "key": "talon",
        "name": "刀锋之影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Talon.png",
        "tier": 3,
        "rank": 29,
        "winRate": 50.9418,
        "pickRate": 1.65958,
        "banRate": 9.77607
      },
      {
        "key": "taliyah",
        "name": "岩雀",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Taliyah.png",
        "tier": 3,
        "rank": 30,
        "winRate": 50.645700000000005,
        "pickRate": 2.04009,
        "banRate": 0.726441
      },
      {
        "key": "annie",
        "name": "黑暗之女",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Annie.png",
        "tier": 3,
        "rank": 31,
        "winRate": 50.82410000000001,
        "pickRate": 1.85951,
        "banRate": 0.5579230000000001
      },
      {
        "key": "galio",
        "name": "正义巨像",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Galio.png",
        "tier": 3,
        "rank": 32,
        "winRate": 49.2598,
        "pickRate": 4.20923,
        "banRate": 1.9042199999999998
      },
      {
        "key": "viktor",
        "name": "奥术先驱",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Viktor.png",
        "tier": 4,
        "rank": 33,
        "winRate": 47.8718,
        "pickRate": 6.6344899999999996,
        "banRate": 10.395999999999999
      },
      {
        "key": "aurelionsol",
        "name": "铸星龙王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/AurelionSol.png",
        "tier": 4,
        "rank": 34,
        "winRate": 50.6444,
        "pickRate": 1.63477,
        "banRate": 0.592761
      },
      {
        "key": "akshan",
        "name": "影哨",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Akshan.png",
        "tier": 4,
        "rank": 35,
        "winRate": 49.821799999999996,
        "pickRate": 2.18741,
        "banRate": 2.00199
      },
      {
        "key": "swain",
        "name": "诺克萨斯统领",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Swain.png",
        "tier": 4,
        "rank": 36,
        "winRate": 51.5185,
        "pickRate": 0.810059,
        "banRate": 1.86897
      },
      {
        "key": "gragas",
        "name": "酒桶",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Gragas.png",
        "tier": 4,
        "rank": 37,
        "winRate": 52.3155,
        "pickRate": 0.525966,
        "banRate": 0.77364
      },
      {
        "key": "pantheon",
        "name": "不屈之枪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Pantheon.png",
        "tier": 4,
        "rank": 38,
        "winRate": 50.851400000000005,
        "pickRate": 0.9774780000000001,
        "banRate": 3.4577700000000005
      },
      {
        "key": "irelia",
        "name": "刀锋舞者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Irelia.png",
        "tier": 4,
        "rank": 39,
        "winRate": 48.4954,
        "pickRate": 2.7737000000000003,
        "banRate": 12.8008
      },
      {
        "key": "sion",
        "name": "亡灵战神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Sion.png",
        "tier": 4,
        "rank": 40,
        "winRate": 51.3926,
        "pickRate": 0.6092690000000001,
        "banRate": 0.679936
      },
      {
        "key": "kogmaw",
        "name": "深渊巨口",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/KogMaw.png",
        "tier": 4,
        "rank": 41,
        "winRate": 51.043000000000006,
        "pickRate": 0.714211,
        "banRate": 0.7280329999999999
      },
      {
        "key": "qiyana",
        "name": "元素女皇",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Qiyana.png",
        "tier": 4,
        "rank": 42,
        "winRate": 48.3112,
        "pickRate": 2.50236,
        "banRate": 15.3474
      },
      {
        "key": "malphite",
        "name": "熔岩巨兽",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Malphite.png",
        "tier": 4,
        "rank": 43,
        "winRate": 50.0105,
        "pickRate": 0.771573,
        "banRate": 17.7835
      },
      {
        "key": "orianna",
        "name": "发条魔灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Orianna.png",
        "tier": 4,
        "rank": 44,
        "winRate": 47.1697,
        "pickRate": 4.375430000000001,
        "banRate": 0.553206
      },
      {
        "key": "ziggs",
        "name": "爆破鬼才",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Ziggs.png",
        "tier": 5,
        "rank": 45,
        "winRate": 50.084700000000005,
        "pickRate": 0.622991,
        "banRate": 0.739418
      },
      {
        "key": "nasus",
        "name": "沙漠死神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Nasus.png",
        "tier": 5,
        "rank": 46,
        "winRate": 49.6243,
        "pickRate": 0.626644,
        "banRate": 10.8835
      },
      {
        "key": "naafiri",
        "name": "百裂冥犬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Naafiri.png",
        "tier": 5,
        "rank": 47,
        "winRate": 49.3497,
        "pickRate": 0.702275,
        "banRate": 7.6221
      },
      {
        "key": "kayle",
        "name": "正义天使",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Kayle.png",
        "tier": 5,
        "rank": 48,
        "winRate": 50.0159,
        "pickRate": 0.510295,
        "banRate": 1.27179
      },
      {
        "key": "brand",
        "name": "复仇焰魂",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Brand.png",
        "tier": 5,
        "rank": 49,
        "winRate": 49.5346,
        "pickRate": 0.614912,
        "banRate": 2.6561999999999997
      },
      {
        "key": "ryze",
        "name": "符文法师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Ryze.png",
        "tier": 5,
        "rank": 50,
        "winRate": 47.1835,
        "pickRate": 2.2536199999999997,
        "banRate": 0.432805
      },
      {
        "key": "azir",
        "name": "沙漠皇帝",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Azir.png",
        "tier": 5,
        "rank": 51,
        "winRate": 47.2416,
        "pickRate": 1.96332,
        "banRate": 0.313587
      },
      {
        "key": "cassiopeia",
        "name": "魔蛇之拥",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Cassiopeia.png",
        "tier": 5,
        "rank": 52,
        "winRate": 47.5738,
        "pickRate": 1.22146,
        "banRate": 1.25674
      },
      {
        "key": "jayce",
        "name": "未来守护者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Jayce.png",
        "tier": 5,
        "rank": 53,
        "winRate": 47.7662,
        "pickRate": 0.743318,
        "banRate": 6.93912
      },
      {
        "key": "mel",
        "name": "流光镜影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Mel.png",
        "tier": 5,
        "rank": 54,
        "winRate": 45.6551,
        "pickRate": 1.7780399999999998,
        "banRate": 8.61012
      },
      {
        "key": "tristana",
        "name": "麦林炮手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Tristana.png",
        "tier": 5,
        "rank": 55,
        "winRate": 46.778,
        "pickRate": 0.692979,
        "banRate": 6.86364
      },
      {
        "key": "smolder",
        "name": "炽炎雏龙",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Smolder.png",
        "tier": 5,
        "rank": 56,
        "winRate": 44.3837,
        "pickRate": 0.504531,
        "banRate": 1.4049
      }
    ],
    "adc": [
      {
        "key": "jinx",
        "name": "暴走萝莉",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Jinx.png",
        "tier": 1,
        "rank": 1,
        "winRate": 51.1417,
        "pickRate": 13.1747,
        "banRate": 7.12245
      },
      {
        "key": "kaisa",
        "name": "虚空之女",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Kaisa.png",
        "tier": 1,
        "rank": 2,
        "winRate": 50.12520000000001,
        "pickRate": 21.6988,
        "banRate": 4.2178
      },
      {
        "key": "xayah",
        "name": "逆羽",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Xayah.png",
        "tier": 1,
        "rank": 3,
        "winRate": 51.82299999999999,
        "pickRate": 7.80907,
        "banRate": 2.35346
      },
      {
        "key": "jhin",
        "name": "戏命师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Jhin.png",
        "tier": 2,
        "rank": 4,
        "winRate": 49.702600000000004,
        "pickRate": 19.234,
        "banRate": 2.43892
      },
      {
        "key": "missfortune",
        "name": "赏金猎人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/MissFortune.png",
        "tier": 2,
        "rank": 5,
        "winRate": 50.7765,
        "pickRate": 8.62993,
        "banRate": 1.50408
      },
      {
        "key": "yasuo",
        "name": "疾风剑豪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Yasuo.png",
        "tier": 2,
        "rank": 6,
        "winRate": 52.059,
        "pickRate": 2.35005,
        "banRate": 26.1772
      },
      {
        "key": "twitch",
        "name": "瘟疫之源",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Twitch.png",
        "tier": 2,
        "rank": 7,
        "winRate": 51.164100000000005,
        "pickRate": 5.4705200000000005,
        "banRate": 8.028920000000001
      },
      {
        "key": "velkoz",
        "name": "虚空之眼",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Velkoz.png",
        "tier": 2,
        "rank": 8,
        "winRate": 54.3516,
        "pickRate": 0.7664960000000001,
        "banRate": 1.95567
      },
      {
        "key": "sivir",
        "name": "战争女神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Sivir.png",
        "tier": 2,
        "rank": 9,
        "winRate": 51.200500000000005,
        "pickRate": 4.55499,
        "banRate": 1.68038
      },
      {
        "key": "kogmaw",
        "name": "深渊巨口",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/KogMaw.png",
        "tier": 2,
        "rank": 10,
        "winRate": 52.24870000000001,
        "pickRate": 2.32051,
        "banRate": 0.756925
      },
      {
        "key": "tristana",
        "name": "麦林炮手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Tristana.png",
        "tier": 3,
        "rank": 11,
        "winRate": 49.8863,
        "pickRate": 7.63122,
        "banRate": 7.10297
      },
      {
        "key": "yunara",
        "name": "不破之誓",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Yunara.png",
        "tier": 3,
        "rank": 12,
        "winRate": 49.582,
        "pickRate": 9.11841,
        "banRate": 4.73344
      },
      {
        "key": "zeri",
        "name": "祖安花火",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Zeri.png",
        "tier": 3,
        "rank": 13,
        "winRate": 50.7907,
        "pickRate": 4.58816,
        "banRate": 0.965374
      },
      {
        "key": "swain",
        "name": "诺克萨斯统领",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Swain.png",
        "tier": 3,
        "rank": 14,
        "winRate": 53.287600000000005,
        "pickRate": 0.9820409999999999,
        "banRate": 1.8710399999999998
      },
      {
        "key": "karthus",
        "name": "死亡颂唱者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Karthus.png",
        "tier": 3,
        "rank": 15,
        "winRate": 53.9646,
        "pickRate": 0.649946,
        "banRate": 0.883765
      },
      {
        "key": "hwei",
        "name": "异画师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Hwei.png",
        "tier": 3,
        "rank": 16,
        "winRate": 53.1497,
        "pickRate": 0.948142,
        "banRate": 2.29426
      },
      {
        "key": "aphelios",
        "name": "残月之肃",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Aphelios.png",
        "tier": 3,
        "rank": 17,
        "winRate": 49.6655,
        "pickRate": 7.40074,
        "banRate": 3.72951
      },
      {
        "key": "caitlyn",
        "name": "皮城女警",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Caitlyn.png",
        "tier": 3,
        "rank": 18,
        "winRate": 48.3344,
        "pickRate": 13.129,
        "banRate": 21.1556
      },
      {
        "key": "lucian",
        "name": "圣枪游侠",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Lucian.png",
        "tier": 3,
        "rank": 19,
        "winRate": 49.2445,
        "pickRate": 8.74943,
        "banRate": 2.2949
      },
      {
        "key": "ashe",
        "name": "寒冰射手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Ashe.png",
        "tier": 3,
        "rank": 20,
        "winRate": 49.8454,
        "pickRate": 5.768680000000001,
        "banRate": 1.57456
      },
      {
        "key": "veigar",
        "name": "邪恶小法师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Veigar.png",
        "tier": 3,
        "rank": 21,
        "winRate": 52.608,
        "pickRate": 1.06384,
        "banRate": 1.0131599999999998
      },
      {
        "key": "smolder",
        "name": "炽炎雏龙",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Smolder.png",
        "tier": 3,
        "rank": 22,
        "winRate": 50.067099999999996,
        "pickRate": 3.99867,
        "banRate": 1.49334
      },
      {
        "key": "lux",
        "name": "光辉女郎",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Lux.png",
        "tier": 3,
        "rank": 23,
        "winRate": 52.487899999999996,
        "pickRate": 0.8280799999999999,
        "banRate": 3.77732
      },
      {
        "key": "nilah",
        "name": "不羁之悦",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Nilah.png",
        "tier": 3,
        "rank": 24,
        "winRate": 52.126099999999994,
        "pickRate": 1.0828900000000001,
        "banRate": 1.8814399999999998
      },
      {
        "key": "draven",
        "name": "荣耀行刑官",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Draven.png",
        "tier": 3,
        "rank": 25,
        "winRate": 49.638799999999996,
        "pickRate": 4.16788,
        "banRate": 15.0481
      },
      {
        "key": "ziggs",
        "name": "爆破鬼才",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Ziggs.png",
        "tier": 3,
        "rank": 26,
        "winRate": 51.2551,
        "pickRate": 1.61254,
        "banRate": 0.7766430000000001
      },
      {
        "key": "samira",
        "name": "沙漠玫瑰",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Samira.png",
        "tier": 3,
        "rank": 27,
        "winRate": 49.8534,
        "pickRate": 3.6066000000000003,
        "banRate": 5.50391
      },
      {
        "key": "xerath",
        "name": "远古巫灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Xerath.png",
        "tier": 4,
        "rank": 28,
        "winRate": 52.33219999999999,
        "pickRate": 0.6982119999999999,
        "banRate": 7.61987
      },
      {
        "key": "varus",
        "name": "惩戒之箭",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Varus.png",
        "tier": 4,
        "rank": 29,
        "winRate": 49.385600000000004,
        "pickRate": 4.082050000000001,
        "banRate": 1.1089200000000001
      },
      {
        "key": "aurelionsol",
        "name": "铸星龙王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/AurelionSol.png",
        "tier": 4,
        "rank": 30,
        "winRate": 52.5021,
        "pickRate": 0.618548,
        "banRate": 0.572981
      },
      {
        "key": "katarina",
        "name": "不祥之刃",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Katarina.png",
        "tier": 4,
        "rank": 31,
        "winRate": 51.346199999999996,
        "pickRate": 0.9233629999999999,
        "banRate": 11.8276
      },
      {
        "key": "kalista",
        "name": "复仇之矛",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Kalista.png",
        "tier": 4,
        "rank": 32,
        "winRate": 48.800900000000006,
        "pickRate": 4.7606,
        "banRate": 2.1273899999999997
      },
      {
        "key": "syndra",
        "name": "暗黑元首",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Syndra.png",
        "tier": 4,
        "rank": 33,
        "winRate": 51.370400000000004,
        "pickRate": 0.8952740000000001,
        "banRate": 8.00188
      },
      {
        "key": "vayne",
        "name": "暗夜猎手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Vayne.png",
        "tier": 4,
        "rank": 34,
        "winRate": 49.1556,
        "pickRate": 3.53901,
        "banRate": 3.8372499999999996
      },
      {
        "key": "viktor",
        "name": "奥术先驱",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Viktor.png",
        "tier": 4,
        "rank": 35,
        "winRate": 50.1251,
        "pickRate": 1.72553,
        "banRate": 10.347000000000001
      },
      {
        "key": "ezreal",
        "name": "探险家",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Ezreal.png",
        "tier": 4,
        "rank": 36,
        "winRate": 46.1947,
        "pickRate": 12.6436,
        "banRate": 4.03365
      },
      {
        "key": "corki",
        "name": "英勇投弹手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Corki.png",
        "tier": 4,
        "rank": 37,
        "winRate": 48.7848,
        "pickRate": 2.01921,
        "banRate": 0.335285
      },
      {
        "key": "seraphine",
        "name": "星籁歌姬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Seraphine.png",
        "tier": 4,
        "rank": 38,
        "winRate": 50.1452,
        "pickRate": 0.5420320000000001,
        "banRate": 4.383030000000001
      },
      {
        "key": "mel",
        "name": "流光镜影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Mel.png",
        "tier": 5,
        "rank": 39,
        "winRate": 46.535,
        "pickRate": 0.517132,
        "banRate": 8.32059
      }
    ],
    "support": [
      {
        "key": "thresh",
        "name": "魂锁典狱长",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Thresh.png",
        "tier": 1,
        "rank": 1,
        "winRate": 51.696,
        "pickRate": 14.9008,
        "banRate": 13.311899999999998
      },
      {
        "key": "leona",
        "name": "曙光女神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Leona.png",
        "tier": 1,
        "rank": 2,
        "winRate": 52.005100000000006,
        "pickRate": 8.35259,
        "banRate": 9.16063
      },
      {
        "key": "blitzcrank",
        "name": "蒸汽机器人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Blitzcrank.png",
        "tier": 2,
        "rank": 3,
        "winRate": 51.2937,
        "pickRate": 7.688549999999999,
        "banRate": 15.0085
      },
      {
        "key": "braum",
        "name": "弗雷尔卓德之心",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Braum.png",
        "tier": 2,
        "rank": 4,
        "winRate": 51.8796,
        "pickRate": 5.44029,
        "banRate": 6.727619999999999
      },
      {
        "key": "nami",
        "name": "唤潮鲛姬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Nami.png",
        "tier": 2,
        "rank": 5,
        "winRate": 50.7235,
        "pickRate": 8.99384,
        "banRate": 1.1423
      },
      {
        "key": "alistar",
        "name": "牛头酋长",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Alistar.png",
        "tier": 2,
        "rank": 6,
        "winRate": 51.2802,
        "pickRate": 6.3344499999999995,
        "banRate": 2.25931
      },
      {
        "key": "lulu",
        "name": "仙灵女巫",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Lulu.png",
        "tier": 2,
        "rank": 7,
        "winRate": 49.666199999999996,
        "pickRate": 12.3558,
        "banRate": 14.2429
      },
      {
        "key": "rell",
        "name": "镕铁少女",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Rell.png",
        "tier": 2,
        "rank": 8,
        "winRate": 51.9117,
        "pickRate": 3.9818100000000003,
        "banRate": 1.4168399999999999
      },
      {
        "key": "senna",
        "name": "涤魂圣枪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Senna.png",
        "tier": 2,
        "rank": 9,
        "winRate": 51.1192,
        "pickRate": 5.65224,
        "banRate": 1.29794
      },
      {
        "key": "janna",
        "name": "风暴之怒",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Janna.png",
        "tier": 2,
        "rank": 10,
        "winRate": 51.3574,
        "pickRate": 4.94311,
        "banRate": 1.28493
      },
      {
        "key": "seraphine",
        "name": "星籁歌姬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Seraphine.png",
        "tier": 2,
        "rank": 11,
        "winRate": 50.5711,
        "pickRate": 6.56878,
        "banRate": 4.66043
      },
      {
        "key": "nautilus",
        "name": "深海泰坦",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Nautilus.png",
        "tier": 2,
        "rank": 12,
        "winRate": 49.4125,
        "pickRate": 10.584399999999999,
        "banRate": 15.168899999999999
      },
      {
        "key": "soraka",
        "name": "众星之子",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Soraka.png",
        "tier": 2,
        "rank": 13,
        "winRate": 50.98930000000001,
        "pickRate": 4.73513,
        "banRate": 2.22947
      },
      {
        "key": "rakan",
        "name": "幻翎",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Rakan.png",
        "tier": 2,
        "rank": 14,
        "winRate": 51.012299999999996,
        "pickRate": 4.62938,
        "banRate": 0.398436
      },
      {
        "key": "milio",
        "name": "明烛",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Milio.png",
        "tier": 2,
        "rank": 15,
        "winRate": 50.218799999999995,
        "pickRate": 6.51989,
        "banRate": 4.43437
      },
      {
        "key": "zilean",
        "name": "时光守护者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Zilean.png",
        "tier": 2,
        "rank": 16,
        "winRate": 51.5154,
        "pickRate": 2.89376,
        "banRate": 1.8453399999999998
      },
      {
        "key": "sona",
        "name": "琴瑟仙女",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Sona.png",
        "tier": 2,
        "rank": 17,
        "winRate": 51.6883,
        "pickRate": 2.6572,
        "banRate": 0.212395
      },
      {
        "key": "velkoz",
        "name": "虚空之眼",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Velkoz.png",
        "tier": 2,
        "rank": 18,
        "winRate": 50.8973,
        "pickRate": 3.2649999999999997,
        "banRate": 2.019
      },
      {
        "key": "pyke",
        "name": "血港鬼影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Pyke.png",
        "tier": 2,
        "rank": 19,
        "winRate": 49.272,
        "pickRate": 5.83103,
        "banRate": 24.4513
      },
      {
        "key": "morgana",
        "name": "堕落天使",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Morgana.png",
        "tier": 3,
        "rank": 20,
        "winRate": 49.7688,
        "pickRate": 4.19772,
        "banRate": 17.574
      },
      {
        "key": "lux",
        "name": "光辉女郎",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Lux.png",
        "tier": 3,
        "rank": 21,
        "winRate": 48.9408,
        "pickRate": 6.418310000000001,
        "banRate": 3.9141000000000004
      },
      {
        "key": "taric",
        "name": "瓦洛兰之盾",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Taric.png",
        "tier": 3,
        "rank": 22,
        "winRate": 52.215,
        "pickRate": 1.2405899999999999,
        "banRate": 0.23750400000000002
      },
      {
        "key": "karma",
        "name": "天启者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Karma.png",
        "tier": 3,
        "rank": 23,
        "winRate": 48.476,
        "pickRate": 7.65948,
        "banRate": 3.20043
      },
      {
        "key": "zyra",
        "name": "荆棘之兴",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Zyra.png",
        "tier": 3,
        "rank": 24,
        "winRate": 50.3564,
        "pickRate": 2.67632,
        "banRate": 4.2504599999999995
      },
      {
        "key": "poppy",
        "name": "圣锤之毅",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Poppy.png",
        "tier": 3,
        "rank": 25,
        "winRate": 51.062,
        "pickRate": 1.67575,
        "banRate": 3.32935
      },
      {
        "key": "maokai",
        "name": "扭曲树精",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Maokai.png",
        "tier": 3,
        "rank": 26,
        "winRate": 50.854200000000006,
        "pickRate": 1.6290099999999998,
        "banRate": 0.167237
      },
      {
        "key": "bard",
        "name": "星界游神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Bard.png",
        "tier": 3,
        "rank": 27,
        "winRate": 48.7859,
        "pickRate": 4.30549,
        "banRate": 1.90869
      },
      {
        "key": "renata",
        "name": "炼金男爵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Renata.png",
        "tier": 3,
        "rank": 28,
        "winRate": 49.7681,
        "pickRate": 2.43035,
        "banRate": 0.41034799999999994
      },
      {
        "key": "amumu",
        "name": "殇之木乃伊",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Amumu.png",
        "tier": 4,
        "rank": 29,
        "winRate": 51.84609999999999,
        "pickRate": 0.738118,
        "banRate": 0.91269
      },
      {
        "key": "yuumi",
        "name": "魔法猫咪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Yuumi.png",
        "tier": 4,
        "rank": 30,
        "winRate": 47.543400000000005,
        "pickRate": 5.4861699999999995,
        "banRate": 8.2117
      },
      {
        "key": "tahmkench",
        "name": "河流之王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/TahmKench.png",
        "tier": 4,
        "rank": 31,
        "winRate": 49.187599999999996,
        "pickRate": 2.25664,
        "banRate": 2.27876
      },
      {
        "key": "xerath",
        "name": "远古巫灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Xerath.png",
        "tier": 4,
        "rank": 32,
        "winRate": 48.4689,
        "pickRate": 2.82629,
        "banRate": 7.8506800000000005
      },
      {
        "key": "brand",
        "name": "复仇焰魂",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Brand.png",
        "tier": 4,
        "rank": 33,
        "winRate": 48.7799,
        "pickRate": 2.31655,
        "banRate": 2.73864
      },
      {
        "key": "pantheon",
        "name": "不屈之枪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Pantheon.png",
        "tier": 4,
        "rank": 34,
        "winRate": 47.834500000000006,
        "pickRate": 3.3816100000000002,
        "banRate": 3.5159299999999996
      },
      {
        "key": "swain",
        "name": "诺克萨斯统领",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Swain.png",
        "tier": 4,
        "rank": 35,
        "winRate": 48.263099999999994,
        "pickRate": 2.7754600000000003,
        "banRate": 1.93222
      },
      {
        "key": "galio",
        "name": "正义巨像",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Galio.png",
        "tier": 4,
        "rank": 36,
        "winRate": 50.5182,
        "pickRate": 0.816777,
        "banRate": 1.83948
      },
      {
        "key": "elise",
        "name": "蜘蛛女皇",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Elise.png",
        "tier": 4,
        "rank": 37,
        "winRate": 50.297000000000004,
        "pickRate": 0.764626,
        "banRate": 2.30526
      },
      {
        "key": "neeko",
        "name": "万花通灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Neeko.png",
        "tier": 4,
        "rank": 38,
        "winRate": 48.7081,
        "pickRate": 1.6843400000000002,
        "banRate": 0.704698
      },
      {
        "key": "hwei",
        "name": "异画师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Hwei.png",
        "tier": 4,
        "rank": 39,
        "winRate": 50.3074,
        "pickRate": 0.631257,
        "banRate": 2.2790399999999997
      },
      {
        "key": "leblanc",
        "name": "诡术妖姬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Leblanc.png",
        "tier": 5,
        "rank": 40,
        "winRate": 49.1292,
        "pickRate": 0.825077,
        "banRate": 17.4708
      },
      {
        "key": "shaco",
        "name": "恶魔小丑",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Shaco.png",
        "tier": 5,
        "rank": 41,
        "winRate": 47.7645,
        "pickRate": 1.18674,
        "banRate": 17.1811
      },
      {
        "key": "zoe",
        "name": "暮光星灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Zoe.png",
        "tier": 5,
        "rank": 42,
        "winRate": 48.2112,
        "pickRate": 0.8656240000000001,
        "banRate": 3.3542099999999997
      },
      {
        "key": "sylas",
        "name": "解脱者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Sylas.png",
        "tier": 5,
        "rank": 43,
        "winRate": 46.8517,
        "pickRate": 1.21974,
        "banRate": 17.021800000000002
      },
      {
        "key": "shen",
        "name": "暮光之眼",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Shen.png",
        "tier": 5,
        "rank": 44,
        "winRate": 48.1466,
        "pickRate": 0.777509,
        "banRate": 0.730999
      },
      {
        "key": "camille",
        "name": "青钢影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Camille.png",
        "tier": 5,
        "rank": 45,
        "winRate": 46.779700000000005,
        "pickRate": 1.0546099999999998,
        "banRate": 1.87481
      },
      {
        "key": "ashe",
        "name": "寒冰射手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Ashe.png",
        "tier": 5,
        "rank": 46,
        "winRate": 44.565599999999996,
        "pickRate": 0.779945,
        "banRate": 1.51962
      },
      {
        "key": "mel",
        "name": "流光镜影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.21.1/champion/Mel.png",
        "tier": 5,
        "rank": 47,
        "winRate": 42.1415,
        "pickRate": 0.5101910000000001,
        "banRate": 8.298160000000001
      }
    ]
  }
};
