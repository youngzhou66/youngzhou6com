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
  "updatedAt": "2026-12-21T08:20:33.877Z",
  "positions": {
    "top": [
      {
        "key": "malphite",
        "name": "熔岩巨兽",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Malphite.png",
        "tier": 1,
        "rank": 1,
        "winRate": 51.3473,
        "pickRate": 6.89858,
        "banRate": 18.1125
      },
      {
        "key": "garen",
        "name": "德玛西亚之力",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Garen.png",
        "tier": 1,
        "rank": 2,
        "winRate": 50.624199999999995,
        "pickRate": 7.432840000000001,
        "banRate": 5.2569
      },
      {
        "key": "zaahen",
        "name": "不落魔锋",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Zaahen.png",
        "tier": 2,
        "rank": 3,
        "winRate": 51.322,
        "pickRate": 3.90509,
        "banRate": 1.54976
      },
      {
        "key": "kayle",
        "name": "正义天使",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Kayle.png",
        "tier": 2,
        "rank": 4,
        "winRate": 51.9845,
        "pickRate": 2.51981,
        "banRate": 1.7410999999999999
      },
      {
        "key": "camille",
        "name": "青钢影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Camille.png",
        "tier": 2,
        "rank": 5,
        "winRate": 50.821600000000004,
        "pickRate": 4.75666,
        "banRate": 1.9335600000000002
      },
      {
        "key": "fiora",
        "name": "无双剑姬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Fiora.png",
        "tier": 2,
        "rank": 6,
        "winRate": 50.7343,
        "pickRate": 4.67447,
        "banRate": 6.73078
      },
      {
        "key": "darius",
        "name": "诺克萨斯之手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Darius.png",
        "tier": 2,
        "rank": 7,
        "winRate": 49.8882,
        "pickRate": 6.768349999999999,
        "banRate": 14.1207
      },
      {
        "key": "sett",
        "name": "腕豪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Sett.png",
        "tier": 2,
        "rank": 8,
        "winRate": 50.4502,
        "pickRate": 5.34071,
        "banRate": 2.57537
      },
      {
        "key": "gangplank",
        "name": "海洋之灾",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Gangplank.png",
        "tier": 2,
        "rank": 9,
        "winRate": 50.326800000000006,
        "pickRate": 5.27823,
        "banRate": 9.5343
      },
      {
        "key": "mordekaiser",
        "name": "铁铠冥魂",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Mordekaiser.png",
        "tier": 2,
        "rank": 10,
        "winRate": 50.3731,
        "pickRate": 5.07681,
        "banRate": 7.74642
      },
      {
        "key": "ornn",
        "name": "山隐之焰",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Ornn.png",
        "tier": 2,
        "rank": 11,
        "winRate": 51.051100000000005,
        "pickRate": 3.49305,
        "banRate": 0.49517199999999995
      },
      {
        "key": "shen",
        "name": "暮光之眼",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Shen.png",
        "tier": 3,
        "rank": 12,
        "winRate": 51.072700000000005,
        "pickRate": 3.1440799999999998,
        "banRate": 0.613946
      },
      {
        "key": "aatrox",
        "name": "暗裔剑魔",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Aatrox.png",
        "tier": 3,
        "rank": 13,
        "winRate": 49.6706,
        "pickRate": 6.558070000000001,
        "banRate": 6.924650000000001
      },
      {
        "key": "teemo",
        "name": "迅捷斥候",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Teemo.png",
        "tier": 3,
        "rank": 14,
        "winRate": 50.636199999999995,
        "pickRate": 3.75565,
        "banRate": 6.80815
      },
      {
        "key": "irelia",
        "name": "刀锋舞者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Irelia.png",
        "tier": 3,
        "rank": 15,
        "winRate": 50.1791,
        "pickRate": 4.39127,
        "banRate": 14.498800000000001
      },
      {
        "key": "renekton",
        "name": "荒漠屠夫",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Renekton.png",
        "tier": 3,
        "rank": 16,
        "winRate": 49.828,
        "pickRate": 5.8449,
        "banRate": 4.4353299999999996
      },
      {
        "key": "sion",
        "name": "亡灵战神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Sion.png",
        "tier": 3,
        "rank": 17,
        "winRate": 50.6071,
        "pickRate": 3.50559,
        "banRate": 5.2108799999999995
      },
      {
        "key": "olaf",
        "name": "狂战士",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Olaf.png",
        "tier": 3,
        "rank": 18,
        "winRate": 50.6228,
        "pickRate": 3.3929899999999997,
        "banRate": 4.10035
      },
      {
        "key": "singed",
        "name": "炼金术士",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Singed.png",
        "tier": 3,
        "rank": 19,
        "winRate": 51.348400000000005,
        "pickRate": 2.2114100000000003,
        "banRate": 0.678064
      },
      {
        "key": "yone",
        "name": "封魔剑魂",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Yone.png",
        "tier": 3,
        "rank": 20,
        "winRate": 48.9288,
        "pickRate": 6.919690000000001,
        "banRate": 13.093399999999999
      },
      {
        "key": "drmundo",
        "name": "祖安狂人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/DrMundo.png",
        "tier": 3,
        "rank": 21,
        "winRate": 50.344699999999996,
        "pickRate": 3.6106800000000003,
        "banRate": 2.4434
      },
      {
        "key": "nasus",
        "name": "沙漠死神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Nasus.png",
        "tier": 3,
        "rank": 22,
        "winRate": 50.5288,
        "pickRate": 3.12561,
        "banRate": 6.02301
      },
      {
        "key": "jax",
        "name": "武器大师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Jax.png",
        "tier": 3,
        "rank": 23,
        "winRate": 49.1996,
        "pickRate": 6.35342,
        "banRate": 10.276100000000001
      },
      {
        "key": "urgot",
        "name": "无畏战车",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Urgot.png",
        "tier": 3,
        "rank": 24,
        "winRate": 51.2364,
        "pickRate": 2.12191,
        "banRate": 0.745262
      },
      {
        "key": "warwick",
        "name": "祖安怒兽",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Warwick.png",
        "tier": 3,
        "rank": 25,
        "winRate": 51.619899999999994,
        "pickRate": 1.5119799999999999,
        "banRate": 1.46654
      },
      {
        "key": "illaoi",
        "name": "海兽祭司",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Illaoi.png",
        "tier": 3,
        "rank": 26,
        "winRate": 50.7243,
        "pickRate": 2.48467,
        "banRate": 5.47074
      },
      {
        "key": "chogath",
        "name": "虚空恐惧",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Chogath.png",
        "tier": 3,
        "rank": 27,
        "winRate": 50.4552,
        "pickRate": 2.7069900000000002,
        "banRate": 6.79047
      },
      {
        "key": "pantheon",
        "name": "不屈之枪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Pantheon.png",
        "tier": 3,
        "rank": 28,
        "winRate": 50.015100000000004,
        "pickRate": 3.2910799999999996,
        "banRate": 3.12862
      },
      {
        "key": "kennen",
        "name": "狂暴之心",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Kennen.png",
        "tier": 3,
        "rank": 29,
        "winRate": 50.568599999999996,
        "pickRate": 2.46042,
        "banRate": 2.03587
      },
      {
        "key": "akali",
        "name": "离群之刺",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Akali.png",
        "tier": 3,
        "rank": 30,
        "winRate": 49.7365,
        "pickRate": 3.1545799999999997,
        "banRate": 19.8667
      },
      {
        "key": "gwen",
        "name": "灵罗娃娃",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Gwen.png",
        "tier": 3,
        "rank": 31,
        "winRate": 50.158899999999996,
        "pickRate": 2.86729,
        "banRate": 3.83199
      },
      {
        "key": "kled",
        "name": "暴怒骑士",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Kled.png",
        "tier": 3,
        "rank": 32,
        "winRate": 51.0126,
        "pickRate": 1.7502299999999997,
        "banRate": 0.88481
      },
      {
        "key": "tryndamere",
        "name": "蛮族之王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Tryndamere.png",
        "tier": 3,
        "rank": 33,
        "winRate": 50.072300000000006,
        "pickRate": 2.7875400000000004,
        "banRate": 2.59264
      },
      {
        "key": "volibear",
        "name": "不灭狂雷",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Volibear.png",
        "tier": 4,
        "rank": 34,
        "winRate": 49.2814,
        "pickRate": 4.146190000000001,
        "banRate": 2.02938
      },
      {
        "key": "anivia",
        "name": "冰晶凤凰",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Anivia.png",
        "tier": 4,
        "rank": 35,
        "winRate": 52.1557,
        "pickRate": 0.714719,
        "banRate": 2.2486699999999997
      },
      {
        "key": "gragas",
        "name": "酒桶",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Gragas.png",
        "tier": 4,
        "rank": 36,
        "winRate": 49.8243,
        "pickRate": 2.53614,
        "banRate": 0.8330310000000001
      },
      {
        "key": "zed",
        "name": "影流之主",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Zed.png",
        "tier": 4,
        "rank": 37,
        "winRate": 50.852799999999995,
        "pickRate": 0.954469,
        "banRate": 24.5505
      },
      {
        "key": "riven",
        "name": "放逐之刃",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Riven.png",
        "tier": 4,
        "rank": 38,
        "winRate": 49.5489,
        "pickRate": 2.73661,
        "banRate": 1.57983
      },
      {
        "key": "gnar",
        "name": "迷失之牙",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Gnar.png",
        "tier": 4,
        "rank": 39,
        "winRate": 48.8808,
        "pickRate": 3.9964399999999998,
        "banRate": 1.55089
      },
      {
        "key": "poppy",
        "name": "圣锤之毅",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Poppy.png",
        "tier": 4,
        "rank": 40,
        "winRate": 50.885000000000005,
        "pickRate": 1.13622,
        "banRate": 3.35935
      },
      {
        "key": "tahmkench",
        "name": "河流之王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/TahmKench.png",
        "tier": 4,
        "rank": 41,
        "winRate": 50.22879999999999,
        "pickRate": 1.6644599999999998,
        "banRate": 2.1019900000000002
      },
      {
        "key": "yasuo",
        "name": "疾风剑豪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Yasuo.png",
        "tier": 4,
        "rank": 42,
        "winRate": 48.646699999999996,
        "pickRate": 2.8986,
        "banRate": 26.6948
      },
      {
        "key": "yorick",
        "name": "牧魂人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Yorick.png",
        "tier": 4,
        "rank": 43,
        "winRate": 49.0853,
        "pickRate": 3.0941,
        "banRate": 5.62104
      },
      {
        "key": "quinn",
        "name": "德玛西亚之翼",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Quinn.png",
        "tier": 4,
        "rank": 44,
        "winRate": 51.071,
        "pickRate": 0.964525,
        "banRate": 0.9112709999999999
      },
      {
        "key": "ambessa",
        "name": "铁血狼母",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Ambessa.png",
        "tier": 4,
        "rank": 45,
        "winRate": 48.361399999999996,
        "pickRate": 4.168340000000001,
        "banRate": 4.6095299999999995
      },
      {
        "key": "jayce",
        "name": "未来守护者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Jayce.png",
        "tier": 4,
        "rank": 46,
        "winRate": 47.5796,
        "pickRate": 5.5358,
        "banRate": 8.74765
      },
      {
        "key": "zac",
        "name": "生化魔人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Zac.png",
        "tier": 4,
        "rank": 47,
        "winRate": 51.873400000000004,
        "pickRate": 0.5221629999999999,
        "banRate": 0.9990749999999999
      },
      {
        "key": "ryze",
        "name": "符文法师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Ryze.png",
        "tier": 4,
        "rank": 48,
        "winRate": 50.8602,
        "pickRate": 0.8275750000000001,
        "banRate": 0.422495
      },
      {
        "key": "vladimir",
        "name": "猩红收割者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Vladimir.png",
        "tier": 5,
        "rank": 49,
        "winRate": 49.519600000000004,
        "pickRate": 1.28507,
        "banRate": 6.72546
      },
      {
        "key": "vayne",
        "name": "暗夜猎手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Vayne.png",
        "tier": 5,
        "rank": 50,
        "winRate": 48.7199,
        "pickRate": 2.00855,
        "banRate": 4.310499999999999
      },
      {
        "key": "sylas",
        "name": "解脱者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Sylas.png",
        "tier": 5,
        "rank": 51,
        "winRate": 49.3413,
        "pickRate": 1.0845,
        "banRate": 16.5289
      },
      {
        "key": "aurora",
        "name": "双界灵兔",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Aurora.png",
        "tier": 5,
        "rank": 52,
        "winRate": 50.47970000000001,
        "pickRate": 0.679772,
        "banRate": 1.39888
      },
      {
        "key": "ksante",
        "name": "纳祖芒荣耀",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/KSante.png",
        "tier": 5,
        "rank": 53,
        "winRate": 47.2696,
        "pickRate": 3.9518400000000002,
        "banRate": 2.68903
      },
      {
        "key": "heimerdinger",
        "name": "大发明家",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Heimerdinger.png",
        "tier": 5,
        "rank": 54,
        "winRate": 49.5081,
        "pickRate": 1.1183500000000002,
        "banRate": 2.08069
      },
      {
        "key": "lissandra",
        "name": "冰霜女巫",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Lissandra.png",
        "tier": 5,
        "rank": 55,
        "winRate": 50.6583,
        "pickRate": 0.5066809999999999,
        "banRate": 4.18885
      },
      {
        "key": "trundle",
        "name": "巨魔之王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Trundle.png",
        "tier": 5,
        "rank": 56,
        "winRate": 48.7169,
        "pickRate": 1.5771400000000002,
        "banRate": 0.467938
      },
      {
        "key": "maokai",
        "name": "扭曲树精",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Maokai.png",
        "tier": 5,
        "rank": 57,
        "winRate": 50.305299999999995,
        "pickRate": 0.5461579999999999,
        "banRate": 0.174889
      },
      {
        "key": "monkeyking",
        "name": "齐天大圣",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/MonkeyKing.png",
        "tier": 5,
        "rank": 58,
        "winRate": 49.2691,
        "pickRate": 0.779834,
        "banRate": 4.5393099999999995
      },
      {
        "key": "rumble",
        "name": "机械公敌",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Rumble.png",
        "tier": 5,
        "rank": 59,
        "winRate": 47.9954,
        "pickRate": 1.5732599999999999,
        "banRate": 0.559296
      },
      {
        "key": "malzahar",
        "name": "虚空先知",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Malzahar.png",
        "tier": 5,
        "rank": 60,
        "winRate": 49.6579,
        "pickRate": 0.5239050000000001,
        "banRate": 8.05001
      },
      {
        "key": "swain",
        "name": "诺克萨斯统领",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Swain.png",
        "tier": 5,
        "rank": 61,
        "winRate": 49.1849,
        "pickRate": 0.552729,
        "banRate": 2.05611
      },
      {
        "key": "udyr",
        "name": "兽灵行者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Udyr.png",
        "tier": 5,
        "rank": 62,
        "winRate": 47.6815,
        "pickRate": 0.531422,
        "banRate": 0.926422
      }
    ],
    "jungle": [
      {
        "key": "sion",
        "name": "亡灵战神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Sion.png",
        "tier": 0,
        "rank": 1,
        "winRate": 54.4733,
        "pickRate": 5.60904,
        "banRate": 5.21712
      },
      {
        "key": "jarvaniv",
        "name": "德玛西亚皇子",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/JarvanIV.png",
        "tier": 1,
        "rank": 2,
        "winRate": 50.468500000000006,
        "pickRate": 8.37184,
        "banRate": 2.31372
      },
      {
        "key": "lillia",
        "name": "含羞蓓蕾",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Lillia.png",
        "tier": 1,
        "rank": 3,
        "winRate": 51.52759999999999,
        "pickRate": 4.76372,
        "banRate": 6.57171
      },
      {
        "key": "leesin",
        "name": "盲僧",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/LeeSin.png",
        "tier": 1,
        "rank": 4,
        "winRate": 48.899100000000004,
        "pickRate": 13.2212,
        "banRate": 16.5305
      },
      {
        "key": "monkeyking",
        "name": "齐天大圣",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/MonkeyKing.png",
        "tier": 1,
        "rank": 5,
        "winRate": 50.853300000000004,
        "pickRate": 5.07446,
        "banRate": 4.66753
      },
      {
        "key": "viego",
        "name": "破败之王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Viego.png",
        "tier": 1,
        "rank": 6,
        "winRate": 49.631,
        "pickRate": 8.44988,
        "banRate": 6.45974
      },
      {
        "key": "chogath",
        "name": "虚空恐惧",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Chogath.png",
        "tier": 1,
        "rank": 7,
        "winRate": 50.9707,
        "pickRate": 4.422750000000001,
        "banRate": 6.801749999999999
      },
      {
        "key": "nocturne",
        "name": "永恒梦魇",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Nocturne.png",
        "tier": 2,
        "rank": 8,
        "winRate": 50.417500000000004,
        "pickRate": 4.8423099999999994,
        "banRate": 8.6238
      },
      {
        "key": "naafiri",
        "name": "百裂冥犬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Naafiri.png",
        "tier": 2,
        "rank": 9,
        "winRate": 50.5351,
        "pickRate": 4.35148,
        "banRate": 11.3569
      },
      {
        "key": "graves",
        "name": "法外狂徒",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Graves.png",
        "tier": 2,
        "rank": 10,
        "winRate": 49.2861,
        "pickRate": 7.7916799999999995,
        "banRate": 7.6991000000000005
      },
      {
        "key": "sylas",
        "name": "解脱者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Sylas.png",
        "tier": 2,
        "rank": 11,
        "winRate": 49.3902,
        "pickRate": 6.05003,
        "banRate": 16.917099999999998
      },
      {
        "key": "zyra",
        "name": "荆棘之兴",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Zyra.png",
        "tier": 2,
        "rank": 12,
        "winRate": 51.978500000000004,
        "pickRate": 2.05986,
        "banRate": 5.64558
      },
      {
        "key": "belveth",
        "name": "虚空女皇",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Belveth.png",
        "tier": 2,
        "rank": 13,
        "winRate": 51.266400000000004,
        "pickRate": 2.97377,
        "banRate": 4.81474
      },
      {
        "key": "talon",
        "name": "刀锋之影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Talon.png",
        "tier": 2,
        "rank": 14,
        "winRate": 50.0005,
        "pickRate": 5.09787,
        "banRate": 8.725330000000001
      },
      {
        "key": "shyvana",
        "name": "龙血武姬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Shyvana.png",
        "tier": 2,
        "rank": 15,
        "winRate": 50.993,
        "pickRate": 3.35142,
        "banRate": 3.7320399999999996
      },
      {
        "key": "kayn",
        "name": "影流之镰",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Kayn.png",
        "tier": 2,
        "rank": 16,
        "winRate": 49.448100000000004,
        "pickRate": 6.03944,
        "banRate": 4.93178
      },
      {
        "key": "zac",
        "name": "生化魔人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Zac.png",
        "tier": 2,
        "rank": 17,
        "winRate": 51.30329999999999,
        "pickRate": 2.49096,
        "banRate": 1.06265
      },
      {
        "key": "warwick",
        "name": "祖安怒兽",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Warwick.png",
        "tier": 2,
        "rank": 18,
        "winRate": 51.0337,
        "pickRate": 2.79126,
        "banRate": 1.49182
      },
      {
        "key": "ekko",
        "name": "时间刺客",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Ekko.png",
        "tier": 2,
        "rank": 19,
        "winRate": 49.988899999999994,
        "pickRate": 4.24647,
        "banRate": 4.82293
      },
      {
        "key": "khazix",
        "name": "虚空掠夺者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Khazix.png",
        "tier": 2,
        "rank": 20,
        "winRate": 49.4682,
        "pickRate": 5.5931,
        "banRate": 3.3999099999999998
      },
      {
        "key": "shaco",
        "name": "恶魔小丑",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Shaco.png",
        "tier": 2,
        "rank": 21,
        "winRate": 49.8983,
        "pickRate": 4.06395,
        "banRate": 17.812
      },
      {
        "key": "hecarim",
        "name": "战争之影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Hecarim.png",
        "tier": 3,
        "rank": 22,
        "winRate": 49.486200000000004,
        "pickRate": 5.12925,
        "banRate": 9.23451
      },
      {
        "key": "zaahen",
        "name": "不落魔锋",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Zaahen.png",
        "tier": 3,
        "rank": 23,
        "winRate": 52.1577,
        "pickRate": 1.47021,
        "banRate": 1.5120500000000001
      },
      {
        "key": "elise",
        "name": "蜘蛛女皇",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Elise.png",
        "tier": 3,
        "rank": 24,
        "winRate": 50.6503,
        "pickRate": 2.93002,
        "banRate": 2.04872
      },
      {
        "key": "masteryi",
        "name": "无极剑圣",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/MasterYi.png",
        "tier": 3,
        "rank": 25,
        "winRate": 49.4312,
        "pickRate": 4.76823,
        "banRate": 13.645499999999998
      },
      {
        "key": "kindred",
        "name": "永猎双子",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Kindred.png",
        "tier": 3,
        "rank": 26,
        "winRate": 50.5818,
        "pickRate": 2.9561,
        "banRate": 2.0197599999999998
      },
      {
        "key": "briar",
        "name": "狂厄蔷薇",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Briar.png",
        "tier": 3,
        "rank": 27,
        "winRate": 50.196,
        "pickRate": 3.40957,
        "banRate": 7.41771
      },
      {
        "key": "reksai",
        "name": "虚空遁地兽",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/RekSai.png",
        "tier": 3,
        "rank": 28,
        "winRate": 52.053700000000006,
        "pickRate": 1.46991,
        "banRate": 0.560048
      },
      {
        "key": "vi",
        "name": "皮城执法官",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Vi.png",
        "tier": 3,
        "rank": 29,
        "winRate": 49.2588,
        "pickRate": 5.24767,
        "banRate": 1.93207
      },
      {
        "key": "taliyah",
        "name": "岩雀",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Taliyah.png",
        "tier": 3,
        "rank": 30,
        "winRate": 50.56699999999999,
        "pickRate": 2.71455,
        "banRate": 2.08983
      },
      {
        "key": "evelynn",
        "name": "痛苦之拥",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Evelynn.png",
        "tier": 3,
        "rank": 31,
        "winRate": 50.3847,
        "pickRate": 2.7723,
        "banRate": 2.55814
      },
      {
        "key": "xinzhao",
        "name": "德邦总管",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/XinZhao.png",
        "tier": 3,
        "rank": 32,
        "winRate": 50.44030000000001,
        "pickRate": 2.61874,
        "banRate": 0.582629
      },
      {
        "key": "sejuani",
        "name": "北地之怒",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Sejuani.png",
        "tier": 3,
        "rank": 33,
        "winRate": 50.81909999999999,
        "pickRate": 2.05125,
        "banRate": 0.27476
      },
      {
        "key": "nidalee",
        "name": "狂野女猎手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Nidalee.png",
        "tier": 3,
        "rank": 34,
        "winRate": 50.1864,
        "pickRate": 2.589,
        "banRate": 2.08306
      },
      {
        "key": "ivern",
        "name": "翠神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Ivern.png",
        "tier": 3,
        "rank": 35,
        "winRate": 51.61019999999999,
        "pickRate": 1.31694,
        "banRate": 0.427405
      },
      {
        "key": "fiddlesticks",
        "name": "远古恐惧",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Fiddlesticks.png",
        "tier": 3,
        "rank": 36,
        "winRate": 50.871599999999994,
        "pickRate": 1.84533,
        "banRate": 1.13374
      },
      {
        "key": "diana",
        "name": "皎月女神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Diana.png",
        "tier": 3,
        "rank": 37,
        "winRate": 49.65,
        "pickRate": 3.1322799999999997,
        "banRate": 3.4334700000000002
      },
      {
        "key": "rammus",
        "name": "披甲龙龟",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Rammus.png",
        "tier": 3,
        "rank": 38,
        "winRate": 51.4611,
        "pickRate": 1.35653,
        "banRate": 3.16303
      },
      {
        "key": "udyr",
        "name": "兽灵行者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Udyr.png",
        "tier": 4,
        "rank": 39,
        "winRate": 50.699000000000005,
        "pickRate": 1.69221,
        "banRate": 0.966555
      },
      {
        "key": "nunu",
        "name": "雪原双子",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Nunu.png",
        "tier": 4,
        "rank": 40,
        "winRate": 50.2638,
        "pickRate": 2.0541199999999997,
        "banRate": 0.57118
      },
      {
        "key": "amumu",
        "name": "殇之木乃伊",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Amumu.png",
        "tier": 4,
        "rank": 41,
        "winRate": 50.45119999999999,
        "pickRate": 1.83707,
        "banRate": 0.881276
      },
      {
        "key": "darius",
        "name": "诺克萨斯之手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Darius.png",
        "tier": 4,
        "rank": 42,
        "winRate": 51.579600000000006,
        "pickRate": 0.881936,
        "banRate": 13.817499999999999
      },
      {
        "key": "aatrox",
        "name": "暗裔剑魔",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Aatrox.png",
        "tier": 4,
        "rank": 43,
        "winRate": 50.930600000000005,
        "pickRate": 1.1034499999999998,
        "banRate": 6.78501
      },
      {
        "key": "qiyana",
        "name": "元素女皇",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Qiyana.png",
        "tier": 4,
        "rank": 44,
        "winRate": 47.497,
        "pickRate": 4.68494,
        "banRate": 10.472199999999999
      },
      {
        "key": "rengar",
        "name": "傲之追猎者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Rengar.png",
        "tier": 4,
        "rank": 45,
        "winRate": 47.6802,
        "pickRate": 4.43299,
        "banRate": 8.68849
      },
      {
        "key": "gwen",
        "name": "灵罗娃娃",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Gwen.png",
        "tier": 4,
        "rank": 46,
        "winRate": 50.7727,
        "pickRate": 1.06,
        "banRate": 3.7823200000000003
      },
      {
        "key": "skarner",
        "name": "上古领主",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Skarner.png",
        "tier": 4,
        "rank": 47,
        "winRate": 50.485899999999994,
        "pickRate": 1.05925,
        "banRate": 0.254619
      },
      {
        "key": "gragas",
        "name": "酒桶",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Gragas.png",
        "tier": 4,
        "rank": 48,
        "winRate": 50.7425,
        "pickRate": 0.853183,
        "banRate": 0.805292
      },
      {
        "key": "drmundo",
        "name": "祖安狂人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/DrMundo.png",
        "tier": 4,
        "rank": 49,
        "winRate": 50.402,
        "pickRate": 0.8925270000000001,
        "banRate": 2.36829
      },
      {
        "key": "trundle",
        "name": "巨魔之王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Trundle.png",
        "tier": 5,
        "rank": 50,
        "winRate": 50.8338,
        "pickRate": 0.614302,
        "banRate": 0.45099
      },
      {
        "key": "volibear",
        "name": "不灭狂雷",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Volibear.png",
        "tier": 5,
        "rank": 51,
        "winRate": 49.5177,
        "pickRate": 1.0159,
        "banRate": 1.98252
      },
      {
        "key": "zed",
        "name": "影流之主",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Zed.png",
        "tier": 5,
        "rank": 52,
        "winRate": 46.700199999999995,
        "pickRate": 2.47082,
        "banRate": 25.0008
      },
      {
        "key": "quinn",
        "name": "德玛西亚之翼",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Quinn.png",
        "tier": 5,
        "rank": 53,
        "winRate": 49.4739,
        "pickRate": 0.846651,
        "banRate": 0.9036489999999999
      },
      {
        "key": "karthus",
        "name": "死亡颂唱者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Karthus.png",
        "tier": 5,
        "rank": 54,
        "winRate": 48.199999999999996,
        "pickRate": 1.3897899999999999,
        "banRate": 0.9843390000000001
      },
      {
        "key": "fizz",
        "name": "潮汐海灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Fizz.png",
        "tier": 5,
        "rank": 55,
        "winRate": 49.556,
        "pickRate": 0.652111,
        "banRate": 6.65
      },
      {
        "key": "jax",
        "name": "武器大师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Jax.png",
        "tier": 5,
        "rank": 56,
        "winRate": 49.057,
        "pickRate": 0.760937,
        "banRate": 10.044500000000001
      },
      {
        "key": "jayce",
        "name": "未来守护者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Jayce.png",
        "tier": 5,
        "rank": 57,
        "winRate": 45.3907,
        "pickRate": 4.17392,
        "banRate": 8.74143
      },
      {
        "key": "pantheon",
        "name": "不屈之枪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Pantheon.png",
        "tier": 5,
        "rank": 58,
        "winRate": 47.8077,
        "pickRate": 0.8442750000000001,
        "banRate": 3.00166
      },
      {
        "key": "malphite",
        "name": "熔岩巨兽",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Malphite.png",
        "tier": 5,
        "rank": 59,
        "winRate": 47.4589,
        "pickRate": 0.7400519999999999,
        "banRate": 17.4893
      },
      {
        "key": "ambessa",
        "name": "铁血狼母",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Ambessa.png",
        "tier": 5,
        "rank": 60,
        "winRate": 47.515,
        "pickRate": 0.731887,
        "banRate": 4.46285
      },
      {
        "key": "teemo",
        "name": "迅捷斥候",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Teemo.png",
        "tier": 5,
        "rank": 61,
        "winRate": 48.0613,
        "pickRate": 0.542445,
        "banRate": 6.44156
      },
      {
        "key": "locke",
        "name": "灰烬驱魔人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Locke.png",
        "tier": 5,
        "rank": 62,
        "winRate": 45.485,
        "pickRate": 0.6954629999999999,
        "banRate": 19.5973
      }
    ],
    "mid": [
      {
        "key": "ahri",
        "name": "九尾妖狐",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Ahri.png",
        "tier": 0,
        "rank": 1,
        "winRate": 51.3448,
        "pickRate": 10.735999999999999,
        "banRate": 4.24908
      },
      {
        "key": "ekko",
        "name": "时间刺客",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Ekko.png",
        "tier": 1,
        "rank": 2,
        "winRate": 51.7316,
        "pickRate": 5.12043,
        "banRate": 4.82623
      },
      {
        "key": "katarina",
        "name": "不祥之刃",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Katarina.png",
        "tier": 1,
        "rank": 3,
        "winRate": 50.8347,
        "pickRate": 6.3027,
        "banRate": 12.956699999999998
      },
      {
        "key": "fizz",
        "name": "潮汐海灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Fizz.png",
        "tier": 1,
        "rank": 4,
        "winRate": 51.478,
        "pickRate": 4.9377200000000006,
        "banRate": 7.02953
      },
      {
        "key": "annie",
        "name": "黑暗之女",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Annie.png",
        "tier": 1,
        "rank": 5,
        "winRate": 52.6995,
        "pickRate": 2.9629499999999998,
        "banRate": 1.0274699999999999
      },
      {
        "key": "twistedfate",
        "name": "卡牌大师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/TwistedFate.png",
        "tier": 1,
        "rank": 6,
        "winRate": 50.8957,
        "pickRate": 6.20686,
        "banRate": 2.9708200000000002
      },
      {
        "key": "yasuo",
        "name": "疾风剑豪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Yasuo.png",
        "tier": 1,
        "rank": 7,
        "winRate": 49.6326,
        "pickRate": 7.69926,
        "banRate": 26.8087
      },
      {
        "key": "yone",
        "name": "封魔剑魂",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Yone.png",
        "tier": 1,
        "rank": 8,
        "winRate": 49.8662,
        "pickRate": 7.1696800000000005,
        "banRate": 13.0969
      },
      {
        "key": "vex",
        "name": "愁云使者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Vex.png",
        "tier": 1,
        "rank": 9,
        "winRate": 52.330600000000004,
        "pickRate": 2.70378,
        "banRate": 3.8936699999999997
      },
      {
        "key": "lissandra",
        "name": "冰霜女巫",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Lissandra.png",
        "tier": 1,
        "rank": 10,
        "winRate": 50.820600000000006,
        "pickRate": 5.09719,
        "banRate": 4.4944
      },
      {
        "key": "vladimir",
        "name": "猩红收割者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Vladimir.png",
        "tier": 1,
        "rank": 11,
        "winRate": 51.2258,
        "pickRate": 4.165,
        "banRate": 6.81039
      },
      {
        "key": "galio",
        "name": "正义巨像",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Galio.png",
        "tier": 2,
        "rank": 12,
        "winRate": 50.8027,
        "pickRate": 4.68857,
        "banRate": 2.79336
      },
      {
        "key": "viktor",
        "name": "奥术先驱",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Viktor.png",
        "tier": 2,
        "rank": 13,
        "winRate": 49.5911,
        "pickRate": 7.47334,
        "banRate": 7.86261
      },
      {
        "key": "xerath",
        "name": "远古巫灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Xerath.png",
        "tier": 2,
        "rank": 14,
        "winRate": 51.016799999999996,
        "pickRate": 3.8325400000000003,
        "banRate": 7.0967199999999995
      },
      {
        "key": "zed",
        "name": "影流之主",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Zed.png",
        "tier": 2,
        "rank": 15,
        "winRate": 48.958,
        "pickRate": 7.5810699999999995,
        "banRate": 25.212899999999998
      },
      {
        "key": "hwei",
        "name": "异画师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Hwei.png",
        "tier": 2,
        "rank": 16,
        "winRate": 51.0288,
        "pickRate": 3.81887,
        "banRate": 2.5038500000000004
      },
      {
        "key": "akali",
        "name": "离群之刺",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Akali.png",
        "tier": 2,
        "rank": 17,
        "winRate": 49.2992,
        "pickRate": 6.80279,
        "banRate": 19.9376
      },
      {
        "key": "lux",
        "name": "光辉女郎",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Lux.png",
        "tier": 2,
        "rank": 18,
        "winRate": 50.5855,
        "pickRate": 3.7195300000000002,
        "banRate": 3.8514899999999996
      },
      {
        "key": "diana",
        "name": "皎月女神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Diana.png",
        "tier": 2,
        "rank": 19,
        "winRate": 50.7964,
        "pickRate": 3.4407300000000003,
        "banRate": 3.4314999999999998
      },
      {
        "key": "leblanc",
        "name": "诡术妖姬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Leblanc.png",
        "tier": 3,
        "rank": 20,
        "winRate": 49.862,
        "pickRate": 4.448980000000001,
        "banRate": 17.532700000000002
      },
      {
        "key": "malzahar",
        "name": "虚空先知",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Malzahar.png",
        "tier": 3,
        "rank": 21,
        "winRate": 49.6695,
        "pickRate": 4.6864,
        "banRate": 8.49156
      },
      {
        "key": "syndra",
        "name": "暗黑元首",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Syndra.png",
        "tier": 3,
        "rank": 22,
        "winRate": 48.7382,
        "pickRate": 6.614599999999999,
        "banRate": 6.416869999999999
      },
      {
        "key": "sylas",
        "name": "解脱者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Sylas.png",
        "tier": 3,
        "rank": 23,
        "winRate": 48.3733,
        "pickRate": 6.44975,
        "banRate": 16.9243
      },
      {
        "key": "kassadin",
        "name": "虚空行者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Kassadin.png",
        "tier": 3,
        "rank": 24,
        "winRate": 50.246599999999994,
        "pickRate": 3.3707800000000003,
        "banRate": 3.1059900000000003
      },
      {
        "key": "aurora",
        "name": "双界灵兔",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Aurora.png",
        "tier": 3,
        "rank": 25,
        "winRate": 50.788199999999996,
        "pickRate": 2.64409,
        "banRate": 1.45809
      },
      {
        "key": "locke",
        "name": "灰烬驱魔人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Locke.png",
        "tier": 3,
        "rank": 26,
        "winRate": 49.078300000000006,
        "pickRate": 4.5836500000000004,
        "banRate": 20.6284
      },
      {
        "key": "zoe",
        "name": "暮光星灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Zoe.png",
        "tier": 3,
        "rank": 27,
        "winRate": 50.0364,
        "pickRate": 3.11325,
        "banRate": 4.120159999999999
      },
      {
        "key": "veigar",
        "name": "邪恶小法师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Veigar.png",
        "tier": 3,
        "rank": 28,
        "winRate": 50.078199999999995,
        "pickRate": 3.06091,
        "banRate": 0.9072119999999999
      },
      {
        "key": "aurelionsol",
        "name": "铸星龙王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/AurelionSol.png",
        "tier": 3,
        "rank": 29,
        "winRate": 51.3707,
        "pickRate": 1.7597,
        "banRate": 0.6045159999999999
      },
      {
        "key": "akshan",
        "name": "影哨",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Akshan.png",
        "tier": 4,
        "rank": 30,
        "winRate": 49.3341,
        "pickRate": 3.678,
        "banRate": 4.34452
      },
      {
        "key": "velkoz",
        "name": "虚空之眼",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Velkoz.png",
        "tier": 4,
        "rank": 31,
        "winRate": 51.71360000000001,
        "pickRate": 1.2378200000000001,
        "banRate": 2.54079
      },
      {
        "key": "gwen",
        "name": "灵罗娃娃",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Gwen.png",
        "tier": 4,
        "rank": 32,
        "winRate": 53.4828,
        "pickRate": 0.55661,
        "banRate": 3.6089200000000003
      },
      {
        "key": "anivia",
        "name": "冰晶凤凰",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Anivia.png",
        "tier": 4,
        "rank": 33,
        "winRate": 50.465700000000005,
        "pickRate": 2.10258,
        "banRate": 2.32676
      },
      {
        "key": "taliyah",
        "name": "岩雀",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Taliyah.png",
        "tier": 4,
        "rank": 34,
        "winRate": 49.9139,
        "pickRate": 2.37723,
        "banRate": 2.08337
      },
      {
        "key": "talon",
        "name": "刀锋之影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Talon.png",
        "tier": 4,
        "rank": 35,
        "winRate": 50.3476,
        "pickRate": 1.75265,
        "banRate": 8.61226
      },
      {
        "key": "ryze",
        "name": "符文法师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Ryze.png",
        "tier": 4,
        "rank": 36,
        "winRate": 49.0704,
        "pickRate": 2.8201899999999998,
        "banRate": 0.435577
      },
      {
        "key": "riven",
        "name": "放逐之刃",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Riven.png",
        "tier": 4,
        "rank": 37,
        "winRate": 52.2482,
        "pickRate": 0.698821,
        "banRate": 1.54311
      },
      {
        "key": "orianna",
        "name": "发条魔灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Orianna.png",
        "tier": 4,
        "rank": 38,
        "winRate": 47.9179,
        "pickRate": 4.28226,
        "banRate": 0.714935
      },
      {
        "key": "irelia",
        "name": "刀锋舞者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Irelia.png",
        "tier": 4,
        "rank": 39,
        "winRate": 48.5974,
        "pickRate": 2.65529,
        "banRate": 14.4567
      },
      {
        "key": "naafiri",
        "name": "百裂冥犬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Naafiri.png",
        "tier": 4,
        "rank": 40,
        "winRate": 50.9534,
        "pickRate": 0.879507,
        "banRate": 11.2014
      },
      {
        "key": "gragas",
        "name": "酒桶",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Gragas.png",
        "tier": 4,
        "rank": 41,
        "winRate": 52.2633,
        "pickRate": 0.537224,
        "banRate": 0.800551
      },
      {
        "key": "pantheon",
        "name": "不屈之枪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Pantheon.png",
        "tier": 4,
        "rank": 42,
        "winRate": 50.7,
        "pickRate": 0.9125070000000001,
        "banRate": 3.01785
      },
      {
        "key": "qiyana",
        "name": "元素女皇",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Qiyana.png",
        "tier": 4,
        "rank": 43,
        "winRate": 48.743199999999995,
        "pickRate": 1.86822,
        "banRate": 10.4101
      },
      {
        "key": "mel",
        "name": "流光镜影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Mel.png",
        "tier": 4,
        "rank": 44,
        "winRate": 48.9537,
        "pickRate": 1.84578,
        "banRate": 4.37285
      },
      {
        "key": "kayle",
        "name": "正义天使",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Kayle.png",
        "tier": 4,
        "rank": 45,
        "winRate": 51.706799999999994,
        "pickRate": 0.569336,
        "banRate": 1.66477
      },
      {
        "key": "swain",
        "name": "诺克萨斯统领",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Swain.png",
        "tier": 4,
        "rank": 46,
        "winRate": 51.3473,
        "pickRate": 0.651713,
        "banRate": 2.07361
      },
      {
        "key": "azir",
        "name": "沙漠皇帝",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Azir.png",
        "tier": 5,
        "rank": 47,
        "winRate": 48.071000000000005,
        "pickRate": 2.226,
        "banRate": 0.39520700000000003
      },
      {
        "key": "malphite",
        "name": "熔岩巨兽",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Malphite.png",
        "tier": 5,
        "rank": 48,
        "winRate": 49.9155,
        "pickRate": 0.700744,
        "banRate": 17.5951
      },
      {
        "key": "ziggs",
        "name": "爆破鬼才",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Ziggs.png",
        "tier": 5,
        "rank": 49,
        "winRate": 50.244,
        "pickRate": 0.677117,
        "banRate": 0.8163999999999999
      },
      {
        "key": "cassiopeia",
        "name": "魔蛇之拥",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Cassiopeia.png",
        "tier": 5,
        "rank": 50,
        "winRate": 48.316700000000004,
        "pickRate": 1.2248999999999999,
        "banRate": 1.2639900000000002
      },
      {
        "key": "sion",
        "name": "亡灵战神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Sion.png",
        "tier": 5,
        "rank": 51,
        "winRate": 49.168800000000005,
        "pickRate": 0.709179,
        "banRate": 5.13026
      },
      {
        "key": "ezreal",
        "name": "探险家",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Ezreal.png",
        "tier": 5,
        "rank": 52,
        "winRate": 44.024,
        "pickRate": 4.82629,
        "banRate": 12.673699999999998
      },
      {
        "key": "brand",
        "name": "复仇焰魂",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Brand.png",
        "tier": 5,
        "rank": 53,
        "winRate": 49.2995,
        "pickRate": 0.566821,
        "banRate": 2.1774
      }
    ],
    "adc": [
      {
        "key": "jhin",
        "name": "戏命师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Jhin.png",
        "tier": 1,
        "rank": 1,
        "winRate": 50.1978,
        "pickRate": 19.8466,
        "banRate": 4.58056
      },
      {
        "key": "smolder",
        "name": "炽炎雏龙",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Smolder.png",
        "tier": 1,
        "rank": 2,
        "winRate": 51.426899999999996,
        "pickRate": 7.24151,
        "banRate": 2.5535200000000002
      },
      {
        "key": "jinx",
        "name": "暴走萝莉",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Jinx.png",
        "tier": 1,
        "rank": 3,
        "winRate": 50.8609,
        "pickRate": 9.82036,
        "banRate": 2.89285
      },
      {
        "key": "twitch",
        "name": "瘟疫之源",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Twitch.png",
        "tier": 2,
        "rank": 4,
        "winRate": 51.160000000000004,
        "pickRate": 5.8232,
        "banRate": 8.44988
      },
      {
        "key": "zeri",
        "name": "祖安花火",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Zeri.png",
        "tier": 2,
        "rank": 5,
        "winRate": 51.2054,
        "pickRate": 5.76206,
        "banRate": 1.6909500000000002
      },
      {
        "key": "kogmaw",
        "name": "深渊巨口",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/KogMaw.png",
        "tier": 2,
        "rank": 6,
        "winRate": 52.4578,
        "pickRate": 2.46175,
        "banRate": 0.822666
      },
      {
        "key": "corki",
        "name": "英勇投弹手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Corki.png",
        "tier": 2,
        "rank": 7,
        "winRate": 50.5285,
        "pickRate": 7.9082799999999995,
        "banRate": 3.1821099999999998
      },
      {
        "key": "velkoz",
        "name": "虚空之眼",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Velkoz.png",
        "tier": 2,
        "rank": 8,
        "winRate": 53.5462,
        "pickRate": 1.05998,
        "banRate": 2.53477
      },
      {
        "key": "xayah",
        "name": "逆羽",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Xayah.png",
        "tier": 2,
        "rank": 9,
        "winRate": 50.6644,
        "pickRate": 6.7251900000000004,
        "banRate": 3.6018300000000005
      },
      {
        "key": "yunara",
        "name": "不破之誓",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Yunara.png",
        "tier": 2,
        "rank": 10,
        "winRate": 49.6683,
        "pickRate": 9.95462,
        "banRate": 5.02254
      },
      {
        "key": "kaisa",
        "name": "虚空之女",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Kaisa.png",
        "tier": 2,
        "rank": 11,
        "winRate": 48.6996,
        "pickRate": 16.9086,
        "banRate": 4.126110000000001
      },
      {
        "key": "sivir",
        "name": "战争女神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Sivir.png",
        "tier": 2,
        "rank": 12,
        "winRate": 50.9236,
        "pickRate": 4.62348,
        "banRate": 1.94441
      },
      {
        "key": "yasuo",
        "name": "疾风剑豪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Yasuo.png",
        "tier": 2,
        "rank": 13,
        "winRate": 51.544000000000004,
        "pickRate": 2.1715600000000004,
        "banRate": 26.631700000000002
      },
      {
        "key": "swain",
        "name": "诺克萨斯统领",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Swain.png",
        "tier": 2,
        "rank": 14,
        "winRate": 53.0966,
        "pickRate": 1.07724,
        "banRate": 2.11383
      },
      {
        "key": "missfortune",
        "name": "赏金猎人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/MissFortune.png",
        "tier": 2,
        "rank": 15,
        "winRate": 50.2667,
        "pickRate": 6.60129,
        "banRate": 1.1963400000000002
      },
      {
        "key": "hwei",
        "name": "异画师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Hwei.png",
        "tier": 2,
        "rank": 16,
        "winRate": 52.919700000000006,
        "pickRate": 1.11319,
        "banRate": 2.4553100000000003
      },
      {
        "key": "karthus",
        "name": "死亡颂唱者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Karthus.png",
        "tier": 3,
        "rank": 17,
        "winRate": 53.577,
        "pickRate": 0.661147,
        "banRate": 0.914484
      },
      {
        "key": "vayne",
        "name": "暗夜猎手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Vayne.png",
        "tier": 3,
        "rank": 18,
        "winRate": 50.1927,
        "pickRate": 5.355300000000001,
        "banRate": 4.34407
      },
      {
        "key": "tristana",
        "name": "麦林炮手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Tristana.png",
        "tier": 3,
        "rank": 19,
        "winRate": 50.0563,
        "pickRate": 5.03806,
        "banRate": 2.99361
      },
      {
        "key": "ashe",
        "name": "寒冰射手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Ashe.png",
        "tier": 3,
        "rank": 20,
        "winRate": 49.9229,
        "pickRate": 5.4589,
        "banRate": 1.45947
      },
      {
        "key": "draven",
        "name": "荣耀行刑官",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Draven.png",
        "tier": 3,
        "rank": 21,
        "winRate": 50.21060000000001,
        "pickRate": 4.01736,
        "banRate": 14.78
      },
      {
        "key": "lucian",
        "name": "圣枪游侠",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Lucian.png",
        "tier": 3,
        "rank": 22,
        "winRate": 49.133900000000004,
        "pickRate": 7.85252,
        "banRate": 2.06324
      },
      {
        "key": "aurelionsol",
        "name": "铸星龙王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/AurelionSol.png",
        "tier": 3,
        "rank": 23,
        "winRate": 52.94799999999999,
        "pickRate": 0.7126020000000001,
        "banRate": 0.584425
      },
      {
        "key": "varus",
        "name": "惩戒之箭",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Varus.png",
        "tier": 3,
        "rank": 24,
        "winRate": 50.1196,
        "pickRate": 4.129560000000001,
        "banRate": 0.985681
      },
      {
        "key": "caitlyn",
        "name": "皮城女警",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Caitlyn.png",
        "tier": 3,
        "rank": 25,
        "winRate": 48.2495,
        "pickRate": 11.125,
        "banRate": 18.6477
      },
      {
        "key": "aphelios",
        "name": "残月之肃",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Aphelios.png",
        "tier": 3,
        "rank": 26,
        "winRate": 49.4158,
        "pickRate": 5.6015299999999995,
        "banRate": 2.54762
      },
      {
        "key": "samira",
        "name": "沙漠玫瑰",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Samira.png",
        "tier": 3,
        "rank": 27,
        "winRate": 50.0981,
        "pickRate": 3.59133,
        "banRate": 5.03519
      },
      {
        "key": "viktor",
        "name": "奥术先驱",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Viktor.png",
        "tier": 3,
        "rank": 28,
        "winRate": 51.6273,
        "pickRate": 1.22481,
        "banRate": 7.79371
      },
      {
        "key": "mel",
        "name": "流光镜影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Mel.png",
        "tier": 3,
        "rank": 29,
        "winRate": 51.64189999999999,
        "pickRate": 1.19908,
        "banRate": 4.3157
      },
      {
        "key": "ezreal",
        "name": "探险家",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Ezreal.png",
        "tier": 3,
        "rank": 30,
        "winRate": 47.0596,
        "pickRate": 16.2485,
        "banRate": 12.687399999999998
      },
      {
        "key": "ziggs",
        "name": "爆破鬼才",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Ziggs.png",
        "tier": 3,
        "rank": 31,
        "winRate": 50.6682,
        "pickRate": 2.16671,
        "banRate": 0.860294
      },
      {
        "key": "veigar",
        "name": "邪恶小法师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Veigar.png",
        "tier": 3,
        "rank": 32,
        "winRate": 51.864399999999996,
        "pickRate": 0.9274249999999999,
        "banRate": 0.8708810000000001
      },
      {
        "key": "nilah",
        "name": "不羁之悦",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Nilah.png",
        "tier": 4,
        "rank": 33,
        "winRate": 51.1667,
        "pickRate": 1.1717899999999999,
        "banRate": 1.72412
      },
      {
        "key": "kalista",
        "name": "复仇之矛",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Kalista.png",
        "tier": 4,
        "rank": 34,
        "winRate": 49.2986,
        "pickRate": 3.6822100000000004,
        "banRate": 2.50799
      },
      {
        "key": "katarina",
        "name": "不祥之刃",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Katarina.png",
        "tier": 4,
        "rank": 35,
        "winRate": 51.144999999999996,
        "pickRate": 0.9120670000000001,
        "banRate": 12.499699999999999
      },
      {
        "key": "lux",
        "name": "光辉女郎",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Lux.png",
        "tier": 4,
        "rank": 36,
        "winRate": 51.4617,
        "pickRate": 0.7679710000000001,
        "banRate": 3.6975300000000004
      },
      {
        "key": "taliyah",
        "name": "岩雀",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Taliyah.png",
        "tier": 4,
        "rank": 37,
        "winRate": 51.8314,
        "pickRate": 0.556866,
        "banRate": 1.9745
      },
      {
        "key": "xerath",
        "name": "远古巫灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Xerath.png",
        "tier": 4,
        "rank": 38,
        "winRate": 51.377700000000004,
        "pickRate": 0.667456,
        "banRate": 6.8503099999999995
      },
      {
        "key": "syndra",
        "name": "暗黑元首",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Syndra.png",
        "tier": 4,
        "rank": 39,
        "winRate": 50.3464,
        "pickRate": 0.713092,
        "banRate": 6.2269
      },
      {
        "key": "kennen",
        "name": "狂暴之心",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Kennen.png",
        "tier": 5,
        "rank": 40,
        "winRate": 48.3925,
        "pickRate": 0.705901,
        "banRate": 1.56039
      }
    ],
    "support": [
      {
        "key": "thresh",
        "name": "魂锁典狱长",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Thresh.png",
        "tier": 1,
        "rank": 1,
        "winRate": 51.1227,
        "pickRate": 13.222800000000001,
        "banRate": 11.1665
      },
      {
        "key": "nami",
        "name": "唤潮鲛姬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Nami.png",
        "tier": 1,
        "rank": 2,
        "winRate": 50.9789,
        "pickRate": 12.1871,
        "banRate": 1.4936
      },
      {
        "key": "blitzcrank",
        "name": "蒸汽机器人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Blitzcrank.png",
        "tier": 1,
        "rank": 3,
        "winRate": 51.23760000000001,
        "pickRate": 8.062809999999999,
        "banRate": 17.4222
      },
      {
        "key": "alistar",
        "name": "牛头酋长",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Alistar.png",
        "tier": 1,
        "rank": 4,
        "winRate": 51.26690000000001,
        "pickRate": 6.96277,
        "banRate": 3.1419999999999995
      },
      {
        "key": "senna",
        "name": "涤魂圣枪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Senna.png",
        "tier": 1,
        "rank": 5,
        "winRate": 51.4636,
        "pickRate": 6.04889,
        "banRate": 1.36306
      },
      {
        "key": "leona",
        "name": "曙光女神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Leona.png",
        "tier": 1,
        "rank": 6,
        "winRate": 50.9761,
        "pickRate": 7.411130000000001,
        "banRate": 9.81371
      },
      {
        "key": "braum",
        "name": "弗雷尔卓德之心",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Braum.png",
        "tier": 1,
        "rank": 7,
        "winRate": 51.65880000000001,
        "pickRate": 4.96349,
        "banRate": 6.262
      },
      {
        "key": "lulu",
        "name": "仙灵女巫",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Lulu.png",
        "tier": 1,
        "rank": 8,
        "winRate": 49.8997,
        "pickRate": 12.038699999999999,
        "banRate": 16.3094
      },
      {
        "key": "janna",
        "name": "风暴之怒",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Janna.png",
        "tier": 2,
        "rank": 9,
        "winRate": 51.4156,
        "pickRate": 4.520169999999999,
        "banRate": 1.05589
      },
      {
        "key": "rell",
        "name": "镕铁少女",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Rell.png",
        "tier": 2,
        "rank": 10,
        "winRate": 51.59780000000001,
        "pickRate": 3.8921799999999998,
        "banRate": 1.38443
      },
      {
        "key": "nautilus",
        "name": "深海泰坦",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Nautilus.png",
        "tier": 2,
        "rank": 11,
        "winRate": 49.4083,
        "pickRate": 10.6714,
        "banRate": 17.0776
      },
      {
        "key": "milio",
        "name": "明烛",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Milio.png",
        "tier": 2,
        "rank": 12,
        "winRate": 50.5587,
        "pickRate": 5.78053,
        "banRate": 3.92409
      },
      {
        "key": "sona",
        "name": "琴瑟仙女",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Sona.png",
        "tier": 2,
        "rank": 13,
        "winRate": 51.3369,
        "pickRate": 3.5542,
        "banRate": 0.315679
      },
      {
        "key": "soraka",
        "name": "众星之子",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Soraka.png",
        "tier": 2,
        "rank": 14,
        "winRate": 50.7728,
        "pickRate": 4.7417300000000004,
        "banRate": 2.1789
      },
      {
        "key": "zilean",
        "name": "时光守护者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Zilean.png",
        "tier": 2,
        "rank": 15,
        "winRate": 51.4392,
        "pickRate": 3.07053,
        "banRate": 1.9360499999999998
      },
      {
        "key": "seraphine",
        "name": "星籁歌姬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Seraphine.png",
        "tier": 2,
        "rank": 16,
        "winRate": 50.1564,
        "pickRate": 6.23355,
        "banRate": 4.092210000000001
      },
      {
        "key": "velkoz",
        "name": "虚空之眼",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Velkoz.png",
        "tier": 2,
        "rank": 17,
        "winRate": 50.8579,
        "pickRate": 3.3709299999999995,
        "banRate": 2.6016500000000002
      },
      {
        "key": "rakan",
        "name": "幻翎",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Rakan.png",
        "tier": 2,
        "rank": 18,
        "winRate": 50.5273,
        "pickRate": 4.13334,
        "banRate": 0.41506499999999996
      },
      {
        "key": "taric",
        "name": "瓦洛兰之盾",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Taric.png",
        "tier": 2,
        "rank": 19,
        "winRate": 52.50280000000001,
        "pickRate": 1.23837,
        "banRate": 0.224253
      },
      {
        "key": "pyke",
        "name": "血港鬼影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Pyke.png",
        "tier": 2,
        "rank": 20,
        "winRate": 49.5028,
        "pickRate": 5.696,
        "banRate": 25.185999999999996
      },
      {
        "key": "galio",
        "name": "正义巨像",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Galio.png",
        "tier": 2,
        "rank": 21,
        "winRate": 51.8983,
        "pickRate": 1.59321,
        "banRate": 2.75638
      },
      {
        "key": "bard",
        "name": "星界游神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Bard.png",
        "tier": 2,
        "rank": 22,
        "winRate": 50.01520000000001,
        "pickRate": 4.596150000000001,
        "banRate": 1.6755499999999999
      },
      {
        "key": "karma",
        "name": "天启者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Karma.png",
        "tier": 3,
        "rank": 23,
        "winRate": 48.7801,
        "pickRate": 7.82081,
        "banRate": 3.6308100000000003
      },
      {
        "key": "morgana",
        "name": "堕落天使",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Morgana.png",
        "tier": 3,
        "rank": 24,
        "winRate": 49.6632,
        "pickRate": 3.85184,
        "banRate": 17.0719
      },
      {
        "key": "poppy",
        "name": "圣锤之毅",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Poppy.png",
        "tier": 3,
        "rank": 25,
        "winRate": 51.0034,
        "pickRate": 1.79102,
        "banRate": 3.37573
      },
      {
        "key": "maokai",
        "name": "扭曲树精",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Maokai.png",
        "tier": 3,
        "rank": 26,
        "winRate": 50.956500000000005,
        "pickRate": 1.7796200000000002,
        "banRate": 0.186867
      },
      {
        "key": "zyra",
        "name": "荆棘之兴",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Zyra.png",
        "tier": 3,
        "rank": 27,
        "winRate": 50.122699999999995,
        "pickRate": 2.64881,
        "banRate": 5.6524600000000005
      },
      {
        "key": "lux",
        "name": "光辉女郎",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Lux.png",
        "tier": 3,
        "rank": 28,
        "winRate": 48.6529,
        "pickRate": 5.74464,
        "banRate": 3.85691
      },
      {
        "key": "neeko",
        "name": "万花通灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Neeko.png",
        "tier": 3,
        "rank": 29,
        "winRate": 50.2432,
        "pickRate": 2.1272599999999997,
        "banRate": 0.9795180000000001
      },
      {
        "key": "elise",
        "name": "蜘蛛女皇",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Elise.png",
        "tier": 3,
        "rank": 30,
        "winRate": 51.709,
        "pickRate": 0.8292970000000001,
        "banRate": 1.98583
      },
      {
        "key": "renata",
        "name": "炼金男爵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Renata.png",
        "tier": 3,
        "rank": 31,
        "winRate": 50.226800000000004,
        "pickRate": 1.7854700000000001,
        "banRate": 0.41512
      },
      {
        "key": "yuumi",
        "name": "魔法猫咪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Yuumi.png",
        "tier": 3,
        "rank": 32,
        "winRate": 47.868300000000005,
        "pickRate": 5.98355,
        "banRate": 8.99142
      },
      {
        "key": "amumu",
        "name": "殇之木乃伊",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Amumu.png",
        "tier": 3,
        "rank": 33,
        "winRate": 51.5953,
        "pickRate": 0.723867,
        "banRate": 0.837515
      },
      {
        "key": "tahmkench",
        "name": "河流之王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/TahmKench.png",
        "tier": 3,
        "rank": 34,
        "winRate": 49.5106,
        "pickRate": 2.06837,
        "banRate": 2.11138
      },
      {
        "key": "xerath",
        "name": "远古巫灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Xerath.png",
        "tier": 4,
        "rank": 35,
        "winRate": 48.4944,
        "pickRate": 2.72105,
        "banRate": 7.07869
      },
      {
        "key": "brand",
        "name": "复仇焰魂",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Brand.png",
        "tier": 4,
        "rank": 36,
        "winRate": 48.991800000000005,
        "pickRate": 1.97354,
        "banRate": 2.27603
      },
      {
        "key": "swain",
        "name": "诺克萨斯统领",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Swain.png",
        "tier": 4,
        "rank": 37,
        "winRate": 48.0951,
        "pickRate": 2.89602,
        "banRate": 2.17788
      },
      {
        "key": "hwei",
        "name": "异画师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Hwei.png",
        "tier": 4,
        "rank": 38,
        "winRate": 50.504599999999996,
        "pickRate": 0.619136,
        "banRate": 2.40535
      },
      {
        "key": "pantheon",
        "name": "不屈之枪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Pantheon.png",
        "tier": 4,
        "rank": 39,
        "winRate": 47.5683,
        "pickRate": 3.26355,
        "banRate": 3.1295499999999996
      },
      {
        "key": "leblanc",
        "name": "诡术妖姬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Leblanc.png",
        "tier": 5,
        "rank": 40,
        "winRate": 48.9159,
        "pickRate": 0.70322,
        "banRate": 16.841800000000003
      },
      {
        "key": "camille",
        "name": "青钢影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Camille.png",
        "tier": 5,
        "rank": 41,
        "winRate": 48.0003,
        "pickRate": 1.38869,
        "banRate": 1.89308
      },
      {
        "key": "sylas",
        "name": "解脱者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Sylas.png",
        "tier": 5,
        "rank": 42,
        "winRate": 47.1922,
        "pickRate": 1.2543199999999999,
        "banRate": 16.5234
      },
      {
        "key": "zoe",
        "name": "暮光星灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Zoe.png",
        "tier": 5,
        "rank": 43,
        "winRate": 47.9358,
        "pickRate": 0.909382,
        "banRate": 4.03242
      },
      {
        "key": "shaco",
        "name": "恶魔小丑",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Shaco.png",
        "tier": 5,
        "rank": 44,
        "winRate": 47.2851,
        "pickRate": 1.13429,
        "banRate": 17.5489
      },
      {
        "key": "shen",
        "name": "暮光之眼",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Shen.png",
        "tier": 5,
        "rank": 45,
        "winRate": 48.411,
        "pickRate": 0.580443,
        "banRate": 0.579659
      },
      {
        "key": "ashe",
        "name": "寒冰射手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Ashe.png",
        "tier": 5,
        "rank": 46,
        "winRate": 44.0342,
        "pickRate": 0.754161,
        "banRate": 1.39993
      }
    ]
  }
};
