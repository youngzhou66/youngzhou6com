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
  "updatedAt": "2026-12-05T12:54:25.308Z",
  "positions": {
    "top": [
      {
        "key": "malphite",
        "name": "熔岩巨兽",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Malphite.png",
        "tier": 1,
        "rank": 1,
        "winRate": 51.3637,
        "pickRate": 6.87531,
        "banRate": 17.773500000000002
      },
      {
        "key": "darius",
        "name": "诺克萨斯之手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Darius.png",
        "tier": 1,
        "rank": 2,
        "winRate": 50.9674,
        "pickRate": 7.177790000000001,
        "banRate": 15.1466
      },
      {
        "key": "garen",
        "name": "德玛西亚之力",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Garen.png",
        "tier": 1,
        "rank": 3,
        "winRate": 50.749,
        "pickRate": 7.02784,
        "banRate": 4.58553
      },
      {
        "key": "ornn",
        "name": "山隐之焰",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Ornn.png",
        "tier": 1,
        "rank": 4,
        "winRate": 51.4552,
        "pickRate": 3.82737,
        "banRate": 0.5562819999999999
      },
      {
        "key": "camille",
        "name": "青钢影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Camille.png",
        "tier": 1,
        "rank": 5,
        "winRate": 50.9579,
        "pickRate": 4.7758,
        "banRate": 1.8238
      },
      {
        "key": "gangplank",
        "name": "海洋之灾",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Gangplank.png",
        "tier": 1,
        "rank": 6,
        "winRate": 50.7989,
        "pickRate": 4.95889,
        "banRate": 9.20651
      },
      {
        "key": "kayle",
        "name": "正义天使",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Kayle.png",
        "tier": 2,
        "rank": 7,
        "winRate": 51.856500000000004,
        "pickRate": 2.74906,
        "banRate": 1.8434099999999998
      },
      {
        "key": "sett",
        "name": "腕豪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Sett.png",
        "tier": 2,
        "rank": 8,
        "winRate": 50.515699999999995,
        "pickRate": 5.40945,
        "banRate": 2.66215
      },
      {
        "key": "aatrox",
        "name": "暗裔剑魔",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Aatrox.png",
        "tier": 2,
        "rank": 9,
        "winRate": 49.998799999999996,
        "pickRate": 6.34335,
        "banRate": 6.878620000000001
      },
      {
        "key": "fiora",
        "name": "无双剑姬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Fiora.png",
        "tier": 2,
        "rank": 10,
        "winRate": 50.7329,
        "pickRate": 4.23619,
        "banRate": 6.28322
      },
      {
        "key": "mordekaiser",
        "name": "铁铠冥魂",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Mordekaiser.png",
        "tier": 2,
        "rank": 11,
        "winRate": 50.3425,
        "pickRate": 4.98346,
        "banRate": 7.89068
      },
      {
        "key": "irelia",
        "name": "刀锋舞者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Irelia.png",
        "tier": 2,
        "rank": 12,
        "winRate": 50.33410000000001,
        "pickRate": 4.51769,
        "banRate": 13.974400000000001
      },
      {
        "key": "zaahen",
        "name": "不落魔锋",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Zaahen.png",
        "tier": 2,
        "rank": 13,
        "winRate": 50.8332,
        "pickRate": 3.69624,
        "banRate": 1.3965999999999998
      },
      {
        "key": "shen",
        "name": "暮光之眼",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Shen.png",
        "tier": 2,
        "rank": 14,
        "winRate": 50.9689,
        "pickRate": 3.30976,
        "banRate": 0.682526
      },
      {
        "key": "teemo",
        "name": "迅捷斥候",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Teemo.png",
        "tier": 2,
        "rank": 15,
        "winRate": 50.675000000000004,
        "pickRate": 3.6466600000000002,
        "banRate": 6.542330000000001
      },
      {
        "key": "yone",
        "name": "封魔剑魂",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Yone.png",
        "tier": 2,
        "rank": 16,
        "winRate": 49.088100000000004,
        "pickRate": 7.145379999999999,
        "banRate": 13.2259
      },
      {
        "key": "renekton",
        "name": "荒漠屠夫",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Renekton.png",
        "tier": 2,
        "rank": 17,
        "winRate": 49.6395,
        "pickRate": 6.15766,
        "banRate": 4.61969
      },
      {
        "key": "sion",
        "name": "亡灵战神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Sion.png",
        "tier": 2,
        "rank": 18,
        "winRate": 50.6173,
        "pickRate": 3.68287,
        "banRate": 0.849446
      },
      {
        "key": "singed",
        "name": "炼金术士",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Singed.png",
        "tier": 2,
        "rank": 19,
        "winRate": 51.5818,
        "pickRate": 2.19894,
        "banRate": 0.719998
      },
      {
        "key": "olaf",
        "name": "狂战士",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Olaf.png",
        "tier": 3,
        "rank": 20,
        "winRate": 50.5691,
        "pickRate": 3.3578900000000003,
        "banRate": 4.001790000000001
      },
      {
        "key": "jax",
        "name": "武器大师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Jax.png",
        "tier": 3,
        "rank": 21,
        "winRate": 49.0751,
        "pickRate": 6.63614,
        "banRate": 10.152700000000001
      },
      {
        "key": "pantheon",
        "name": "不屈之枪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Pantheon.png",
        "tier": 3,
        "rank": 22,
        "winRate": 50.4404,
        "pickRate": 3.36633,
        "banRate": 3.30446
      },
      {
        "key": "kled",
        "name": "暴怒骑士",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Kled.png",
        "tier": 3,
        "rank": 23,
        "winRate": 51.6284,
        "pickRate": 1.73998,
        "banRate": 0.9599460000000001
      },
      {
        "key": "drmundo",
        "name": "祖安狂人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/DrMundo.png",
        "tier": 3,
        "rank": 24,
        "winRate": 50.1989,
        "pickRate": 3.51054,
        "banRate": 2.44769
      },
      {
        "key": "chogath",
        "name": "虚空恐惧",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Chogath.png",
        "tier": 3,
        "rank": 25,
        "winRate": 50.4467,
        "pickRate": 2.82732,
        "banRate": 7.315009999999999
      },
      {
        "key": "nasus",
        "name": "沙漠死神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Nasus.png",
        "tier": 3,
        "rank": 26,
        "winRate": 50.226400000000005,
        "pickRate": 3.06312,
        "banRate": 7.30807
      },
      {
        "key": "warwick",
        "name": "祖安怒兽",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Warwick.png",
        "tier": 3,
        "rank": 27,
        "winRate": 51.7521,
        "pickRate": 1.38973,
        "banRate": 1.53073
      },
      {
        "key": "tryndamere",
        "name": "蛮族之王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Tryndamere.png",
        "tier": 3,
        "rank": 28,
        "winRate": 50.424800000000005,
        "pickRate": 2.77708,
        "banRate": 2.64748
      },
      {
        "key": "gwen",
        "name": "灵罗娃娃",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Gwen.png",
        "tier": 3,
        "rank": 29,
        "winRate": 50.11879999999999,
        "pickRate": 3.03627,
        "banRate": 3.5812299999999997
      },
      {
        "key": "urgot",
        "name": "无畏战车",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Urgot.png",
        "tier": 4,
        "rank": 30,
        "winRate": 50.6931,
        "pickRate": 2.1504,
        "banRate": 0.763738
      },
      {
        "key": "akali",
        "name": "离群之刺",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Akali.png",
        "tier": 4,
        "rank": 31,
        "winRate": 49.272,
        "pickRate": 3.5406,
        "banRate": 19.055
      },
      {
        "key": "gnar",
        "name": "迷失之牙",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Gnar.png",
        "tier": 4,
        "rank": 32,
        "winRate": 49.182900000000004,
        "pickRate": 4.4661,
        "banRate": 1.59673
      },
      {
        "key": "illaoi",
        "name": "海兽祭司",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Illaoi.png",
        "tier": 4,
        "rank": 33,
        "winRate": 50.222500000000004,
        "pickRate": 2.5168,
        "banRate": 5.5728
      },
      {
        "key": "volibear",
        "name": "不灭狂雷",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Volibear.png",
        "tier": 4,
        "rank": 34,
        "winRate": 49.0199,
        "pickRate": 3.71711,
        "banRate": 1.8779899999999998
      },
      {
        "key": "poppy",
        "name": "圣锤之毅",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Poppy.png",
        "tier": 4,
        "rank": 35,
        "winRate": 51.395199999999996,
        "pickRate": 1.05255,
        "banRate": 3.31032
      },
      {
        "key": "gragas",
        "name": "酒桶",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Gragas.png",
        "tier": 4,
        "rank": 36,
        "winRate": 49.7463,
        "pickRate": 2.46111,
        "banRate": 0.7965049999999999
      },
      {
        "key": "riven",
        "name": "放逐之刃",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Riven.png",
        "tier": 4,
        "rank": 37,
        "winRate": 49.5614,
        "pickRate": 2.61818,
        "banRate": 1.53953
      },
      {
        "key": "kennen",
        "name": "狂暴之心",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Kennen.png",
        "tier": 4,
        "rank": 38,
        "winRate": 50.1556,
        "pickRate": 1.90606,
        "banRate": 1.36026
      },
      {
        "key": "ambessa",
        "name": "铁血狼母",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Ambessa.png",
        "tier": 4,
        "rank": 39,
        "winRate": 48.4415,
        "pickRate": 4.25929,
        "banRate": 4.85054
      },
      {
        "key": "jayce",
        "name": "未来守护者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Jayce.png",
        "tier": 4,
        "rank": 40,
        "winRate": 47.7624,
        "pickRate": 5.5749699999999995,
        "banRate": 8.461409999999999
      },
      {
        "key": "tahmkench",
        "name": "河流之王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/TahmKench.png",
        "tier": 4,
        "rank": 41,
        "winRate": 50.1562,
        "pickRate": 1.73712,
        "banRate": 2.12374
      },
      {
        "key": "yasuo",
        "name": "疾风剑豪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Yasuo.png",
        "tier": 4,
        "rank": 42,
        "winRate": 48.4136,
        "pickRate": 3.04016,
        "banRate": 25.750099999999996
      },
      {
        "key": "anivia",
        "name": "冰晶凤凰",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Anivia.png",
        "tier": 4,
        "rank": 43,
        "winRate": 51.843399999999995,
        "pickRate": 0.688529,
        "banRate": 2.2583599999999997
      },
      {
        "key": "quinn",
        "name": "德玛西亚之翼",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Quinn.png",
        "tier": 4,
        "rank": 44,
        "winRate": 51.163199999999996,
        "pickRate": 0.968452,
        "banRate": 0.847433
      },
      {
        "key": "yorick",
        "name": "牧魂人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Yorick.png",
        "tier": 4,
        "rank": 45,
        "winRate": 48.748599999999996,
        "pickRate": 2.78085,
        "banRate": 5.55524
      },
      {
        "key": "lissandra",
        "name": "冰霜女巫",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Lissandra.png",
        "tier": 4,
        "rank": 46,
        "winRate": 51.8536,
        "pickRate": 0.528155,
        "banRate": 4.20096
      },
      {
        "key": "monkeyking",
        "name": "齐天大圣",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/MonkeyKing.png",
        "tier": 5,
        "rank": 47,
        "winRate": 50.3281,
        "pickRate": 0.884516,
        "banRate": 6.155200000000001
      },
      {
        "key": "sylas",
        "name": "解脱者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Sylas.png",
        "tier": 5,
        "rank": 48,
        "winRate": 49.3572,
        "pickRate": 1.17159,
        "banRate": 16.5748
      },
      {
        "key": "vladimir",
        "name": "猩红收割者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Vladimir.png",
        "tier": 5,
        "rank": 49,
        "winRate": 49.403999999999996,
        "pickRate": 1.18713,
        "banRate": 6.50607
      },
      {
        "key": "aurora",
        "name": "双界灵兔",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Aurora.png",
        "tier": 5,
        "rank": 50,
        "winRate": 50.547399999999996,
        "pickRate": 0.684951,
        "banRate": 1.35991
      },
      {
        "key": "heimerdinger",
        "name": "大发明家",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Heimerdinger.png",
        "tier": 5,
        "rank": 51,
        "winRate": 49.5643,
        "pickRate": 1.1522,
        "banRate": 2.07985
      },
      {
        "key": "ksante",
        "name": "纳祖芒荣耀",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/KSante.png",
        "tier": 5,
        "rank": 52,
        "winRate": 46.8655,
        "pickRate": 4.38612,
        "banRate": 2.90636
      },
      {
        "key": "trundle",
        "name": "巨魔之王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Trundle.png",
        "tier": 5,
        "rank": 53,
        "winRate": 48.6559,
        "pickRate": 1.65049,
        "banRate": 0.45011799999999996
      },
      {
        "key": "swain",
        "name": "诺克萨斯统领",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Swain.png",
        "tier": 5,
        "rank": 54,
        "winRate": 50.379200000000004,
        "pickRate": 0.579302,
        "banRate": 2.19566
      },
      {
        "key": "maokai",
        "name": "扭曲树精",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Maokai.png",
        "tier": 5,
        "rank": 55,
        "winRate": 50.289899999999996,
        "pickRate": 0.562859,
        "banRate": 0.187105
      },
      {
        "key": "vayne",
        "name": "暗夜猎手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Vayne.png",
        "tier": 5,
        "rank": 56,
        "winRate": 48.0553,
        "pickRate": 1.6498300000000001,
        "banRate": 3.6821399999999995
      },
      {
        "key": "ryze",
        "name": "符文法师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Ryze.png",
        "tier": 5,
        "rank": 57,
        "winRate": 49.878,
        "pickRate": 0.527183,
        "banRate": 0.282216
      },
      {
        "key": "malzahar",
        "name": "虚空先知",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Malzahar.png",
        "tier": 5,
        "rank": 58,
        "winRate": 49.4415,
        "pickRate": 0.5056889999999999,
        "banRate": 8.30344
      },
      {
        "key": "rumble",
        "name": "机械公敌",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Rumble.png",
        "tier": 5,
        "rank": 59,
        "winRate": 47.4655,
        "pickRate": 1.5246300000000002,
        "banRate": 0.542147
      }
    ],
    "jungle": [
      {
        "key": "monkeyking",
        "name": "齐天大圣",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/MonkeyKing.png",
        "tier": 1,
        "rank": 1,
        "winRate": 51.759,
        "pickRate": 6.8824700000000005,
        "banRate": 6.2875
      },
      {
        "key": "lillia",
        "name": "含羞蓓蕾",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Lillia.png",
        "tier": 1,
        "rank": 2,
        "winRate": 51.7926,
        "pickRate": 4.86961,
        "banRate": 5.6096699999999995
      },
      {
        "key": "chogath",
        "name": "虚空恐惧",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Chogath.png",
        "tier": 1,
        "rank": 3,
        "winRate": 51.6561,
        "pickRate": 4.93546,
        "banRate": 7.328270000000001
      },
      {
        "key": "jarvaniv",
        "name": "德玛西亚皇子",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/JarvanIV.png",
        "tier": 1,
        "rank": 4,
        "winRate": 50.39789999999999,
        "pickRate": 7.883469999999999,
        "banRate": 2.0021
      },
      {
        "key": "viego",
        "name": "破败之王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Viego.png",
        "tier": 1,
        "rank": 5,
        "winRate": 50.024,
        "pickRate": 8.453339999999999,
        "banRate": 6.5113900000000005
      },
      {
        "key": "briar",
        "name": "狂厄蔷薇",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Briar.png",
        "tier": 1,
        "rank": 6,
        "winRate": 51.5068,
        "pickRate": 4.0636,
        "banRate": 8.30155
      },
      {
        "key": "sion",
        "name": "亡灵战神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Sion.png",
        "tier": 1,
        "rank": 7,
        "winRate": 53.82169999999999,
        "pickRate": 1.31477,
        "banRate": 0.8223340000000001
      },
      {
        "key": "leesin",
        "name": "盲僧",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/LeeSin.png",
        "tier": 2,
        "rank": 8,
        "winRate": 48.4758,
        "pickRate": 12.9652,
        "banRate": 15.665299999999998
      },
      {
        "key": "ekko",
        "name": "时间刺客",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Ekko.png",
        "tier": 2,
        "rank": 9,
        "winRate": 50.695299999999996,
        "pickRate": 4.41695,
        "banRate": 4.728190000000001
      },
      {
        "key": "shyvana",
        "name": "龙血武姬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Shyvana.png",
        "tier": 2,
        "rank": 10,
        "winRate": 51.145700000000005,
        "pickRate": 3.6951199999999997,
        "banRate": 4.20803
      },
      {
        "key": "shaco",
        "name": "恶魔小丑",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Shaco.png",
        "tier": 2,
        "rank": 11,
        "winRate": 50.6131,
        "pickRate": 4.24265,
        "banRate": 17.9575
      },
      {
        "key": "kayn",
        "name": "影流之镰",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Kayn.png",
        "tier": 2,
        "rank": 12,
        "winRate": 49.9558,
        "pickRate": 6.21772,
        "banRate": 5.1778900000000005
      },
      {
        "key": "graves",
        "name": "法外狂徒",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Graves.png",
        "tier": 2,
        "rank": 13,
        "winRate": 49.4077,
        "pickRate": 7.47897,
        "banRate": 8.28116
      },
      {
        "key": "naafiri",
        "name": "百裂冥犬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Naafiri.png",
        "tier": 2,
        "rank": 14,
        "winRate": 50.2448,
        "pickRate": 4.84458,
        "banRate": 11.7589
      },
      {
        "key": "talon",
        "name": "刀锋之影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Talon.png",
        "tier": 2,
        "rank": 15,
        "winRate": 50.11259999999999,
        "pickRate": 5.1122,
        "banRate": 8.97966
      },
      {
        "key": "sylas",
        "name": "解脱者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Sylas.png",
        "tier": 2,
        "rank": 16,
        "winRate": 49.403000000000006,
        "pickRate": 5.94155,
        "banRate": 16.786
      },
      {
        "key": "belveth",
        "name": "虚空女皇",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Belveth.png",
        "tier": 2,
        "rank": 17,
        "winRate": 51.408,
        "pickRate": 2.75738,
        "banRate": 4.22434
      },
      {
        "key": "warwick",
        "name": "祖安怒兽",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Warwick.png",
        "tier": 3,
        "rank": 18,
        "winRate": 51.231300000000005,
        "pickRate": 2.74758,
        "banRate": 1.54689
      },
      {
        "key": "elise",
        "name": "蜘蛛女皇",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Elise.png",
        "tier": 3,
        "rank": 19,
        "winRate": 51.1226,
        "pickRate": 2.8357799999999997,
        "banRate": 2.02337
      },
      {
        "key": "masteryi",
        "name": "无极剑圣",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/MasterYi.png",
        "tier": 3,
        "rank": 20,
        "winRate": 49.6478,
        "pickRate": 5.05936,
        "banRate": 14.7023
      },
      {
        "key": "zyra",
        "name": "荆棘之兴",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Zyra.png",
        "tier": 3,
        "rank": 21,
        "winRate": 51.657799999999995,
        "pickRate": 2.00112,
        "banRate": 5.1583
      },
      {
        "key": "hecarim",
        "name": "战争之影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Hecarim.png",
        "tier": 3,
        "rank": 22,
        "winRate": 49.6872,
        "pickRate": 5.10415,
        "banRate": 8.78669
      },
      {
        "key": "khazix",
        "name": "虚空掠夺者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Khazix.png",
        "tier": 3,
        "rank": 23,
        "winRate": 49.447,
        "pickRate": 5.69194,
        "banRate": 3.70187
      },
      {
        "key": "zac",
        "name": "生化魔人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Zac.png",
        "tier": 3,
        "rank": 24,
        "winRate": 51.0442,
        "pickRate": 2.48074,
        "banRate": 1.10645
      },
      {
        "key": "vi",
        "name": "皮城执法官",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Vi.png",
        "tier": 3,
        "rank": 25,
        "winRate": 49.2405,
        "pickRate": 5.39973,
        "banRate": 1.93512
      },
      {
        "key": "rammus",
        "name": "披甲龙龟",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Rammus.png",
        "tier": 3,
        "rank": 26,
        "winRate": 52.1313,
        "pickRate": 1.35154,
        "banRate": 3.25666
      },
      {
        "key": "kindred",
        "name": "永猎双子",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Kindred.png",
        "tier": 3,
        "rank": 27,
        "winRate": 50.679300000000005,
        "pickRate": 2.67861,
        "banRate": 1.83853
      },
      {
        "key": "evelynn",
        "name": "痛苦之拥",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Evelynn.png",
        "tier": 3,
        "rank": 28,
        "winRate": 50.3104,
        "pickRate": 3.0417300000000003,
        "banRate": 2.6233
      },
      {
        "key": "zaahen",
        "name": "不落魔锋",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Zaahen.png",
        "tier": 3,
        "rank": 29,
        "winRate": 51.7541,
        "pickRate": 1.49454,
        "banRate": 1.36915
      },
      {
        "key": "sejuani",
        "name": "北地之怒",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Sejuani.png",
        "tier": 3,
        "rank": 30,
        "winRate": 50.9419,
        "pickRate": 2.18853,
        "banRate": 0.274173
      },
      {
        "key": "reksai",
        "name": "虚空遁地兽",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/RekSai.png",
        "tier": 3,
        "rank": 31,
        "winRate": 51.8272,
        "pickRate": 1.43306,
        "banRate": 0.580121
      },
      {
        "key": "taliyah",
        "name": "岩雀",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Taliyah.png",
        "tier": 3,
        "rank": 32,
        "winRate": 50.226400000000005,
        "pickRate": 2.88799,
        "banRate": 1.9790599999999998
      },
      {
        "key": "xinzhao",
        "name": "德邦总管",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/XinZhao.png",
        "tier": 3,
        "rank": 33,
        "winRate": 50.3344,
        "pickRate": 2.75816,
        "banRate": 0.591374
      },
      {
        "key": "darius",
        "name": "诺克萨斯之手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Darius.png",
        "tier": 3,
        "rank": 34,
        "winRate": 51.7903,
        "pickRate": 1.1374799999999998,
        "banRate": 15.0002
      },
      {
        "key": "nidalee",
        "name": "狂野女猎手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Nidalee.png",
        "tier": 3,
        "rank": 35,
        "winRate": 50.44650000000001,
        "pickRate": 2.51286,
        "banRate": 2.25121
      },
      {
        "key": "nunu",
        "name": "雪原双子",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Nunu.png",
        "tier": 3,
        "rank": 36,
        "winRate": 50.72839999999999,
        "pickRate": 2.06086,
        "banRate": 0.5569000000000001
      },
      {
        "key": "fiddlesticks",
        "name": "远古恐惧",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Fiddlesticks.png",
        "tier": 3,
        "rank": 37,
        "winRate": 50.7431,
        "pickRate": 1.7996100000000002,
        "banRate": 1.10674
      },
      {
        "key": "diana",
        "name": "皎月女神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Diana.png",
        "tier": 3,
        "rank": 38,
        "winRate": 49.449,
        "pickRate": 3.1717799999999996,
        "banRate": 3.3833299999999995
      },
      {
        "key": "nocturne",
        "name": "永恒梦魇",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Nocturne.png",
        "tier": 3,
        "rank": 39,
        "winRate": 48.8947,
        "pickRate": 4.08136,
        "banRate": 8.23795
      },
      {
        "key": "ivern",
        "name": "翠神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Ivern.png",
        "tier": 3,
        "rank": 40,
        "winRate": 51.9174,
        "pickRate": 1.01813,
        "banRate": 0.316256
      },
      {
        "key": "drmundo",
        "name": "祖安狂人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/DrMundo.png",
        "tier": 3,
        "rank": 41,
        "winRate": 51.498900000000006,
        "pickRate": 1.12125,
        "banRate": 2.41245
      },
      {
        "key": "udyr",
        "name": "兽灵行者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Udyr.png",
        "tier": 4,
        "rank": 42,
        "winRate": 50.5618,
        "pickRate": 1.72199,
        "banRate": 0.948032
      },
      {
        "key": "amumu",
        "name": "殇之木乃伊",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Amumu.png",
        "tier": 4,
        "rank": 43,
        "winRate": 50.2744,
        "pickRate": 1.8428300000000002,
        "banRate": 0.946179
      },
      {
        "key": "gwen",
        "name": "灵罗娃娃",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Gwen.png",
        "tier": 4,
        "rank": 44,
        "winRate": 51.1683,
        "pickRate": 1.07921,
        "banRate": 3.5535799999999997
      },
      {
        "key": "skarner",
        "name": "上古领主",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Skarner.png",
        "tier": 4,
        "rank": 45,
        "winRate": 50.8458,
        "pickRate": 1.1660300000000001,
        "banRate": 0.276435
      },
      {
        "key": "rengar",
        "name": "傲之追猎者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Rengar.png",
        "tier": 4,
        "rank": 46,
        "winRate": 48.0281,
        "pickRate": 4.00977,
        "banRate": 7.96413
      },
      {
        "key": "aatrox",
        "name": "暗裔剑魔",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Aatrox.png",
        "tier": 4,
        "rank": 47,
        "winRate": 50.8159,
        "pickRate": 0.935241,
        "banRate": 6.74123
      },
      {
        "key": "qiyana",
        "name": "元素女皇",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Qiyana.png",
        "tier": 4,
        "rank": 48,
        "winRate": 46.6507,
        "pickRate": 5.37985,
        "banRate": 13.906699999999999
      },
      {
        "key": "maokai",
        "name": "扭曲树精",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Maokai.png",
        "tier": 4,
        "rank": 49,
        "winRate": 51.01989999999999,
        "pickRate": 0.5461889999999999,
        "banRate": 0.188131
      },
      {
        "key": "trundle",
        "name": "巨魔之王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Trundle.png",
        "tier": 4,
        "rank": 50,
        "winRate": 50.49439999999999,
        "pickRate": 0.700643,
        "banRate": 0.44003200000000003
      },
      {
        "key": "fizz",
        "name": "潮汐海灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Fizz.png",
        "tier": 4,
        "rank": 51,
        "winRate": 50.376200000000004,
        "pickRate": 0.6801699999999999,
        "banRate": 6.80983
      },
      {
        "key": "gragas",
        "name": "酒桶",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Gragas.png",
        "tier": 4,
        "rank": 52,
        "winRate": 50.1958,
        "pickRate": 0.7811,
        "banRate": 0.77516
      },
      {
        "key": "zed",
        "name": "影流之主",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Zed.png",
        "tier": 4,
        "rank": 53,
        "winRate": 46.8812,
        "pickRate": 2.66728,
        "banRate": 25.3784
      },
      {
        "key": "volibear",
        "name": "不灭狂雷",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Volibear.png",
        "tier": 4,
        "rank": 54,
        "winRate": 49.7383,
        "pickRate": 0.9182950000000001,
        "banRate": 1.84398
      },
      {
        "key": "karthus",
        "name": "死亡颂唱者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Karthus.png",
        "tier": 5,
        "rank": 55,
        "winRate": 48.3836,
        "pickRate": 1.40656,
        "banRate": 0.9661609999999999
      },
      {
        "key": "jax",
        "name": "武器大师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Jax.png",
        "tier": 5,
        "rank": 56,
        "winRate": 49.2384,
        "pickRate": 0.7990759999999999,
        "banRate": 9.99783
      },
      {
        "key": "quinn",
        "name": "德玛西亚之翼",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Quinn.png",
        "tier": 5,
        "rank": 57,
        "winRate": 49.2456,
        "pickRate": 0.860496,
        "banRate": 0.843933
      },
      {
        "key": "jayce",
        "name": "未来守护者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Jayce.png",
        "tier": 5,
        "rank": 58,
        "winRate": 45.4109,
        "pickRate": 4.49054,
        "banRate": 8.45469
      },
      {
        "key": "pantheon",
        "name": "不屈之枪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Pantheon.png",
        "tier": 5,
        "rank": 59,
        "winRate": 47.7917,
        "pickRate": 0.932058,
        "banRate": 3.2519199999999997
      },
      {
        "key": "malphite",
        "name": "熔岩巨兽",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Malphite.png",
        "tier": 5,
        "rank": 60,
        "winRate": 47.932900000000004,
        "pickRate": 0.701298,
        "banRate": 17.313200000000002
      },
      {
        "key": "teemo",
        "name": "迅捷斥候",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Teemo.png",
        "tier": 5,
        "rank": 61,
        "winRate": 48.2966,
        "pickRate": 0.519412,
        "banRate": 6.3119
      },
      {
        "key": "ambessa",
        "name": "铁血狼母",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Ambessa.png",
        "tier": 5,
        "rank": 62,
        "winRate": 46.7228,
        "pickRate": 0.778978,
        "banRate": 4.7479000000000005
      },
      {
        "key": "locke",
        "name": "灰烬驱魔人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Locke.png",
        "tier": 5,
        "rank": 63,
        "winRate": 45.4047,
        "pickRate": 0.7684599999999999,
        "banRate": 24.127499999999998
      }
    ],
    "mid": [
      {
        "key": "ahri",
        "name": "九尾妖狐",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Ahri.png",
        "tier": 1,
        "rank": 1,
        "winRate": 51.3825,
        "pickRate": 11.0888,
        "banRate": 4.20252
      },
      {
        "key": "ekko",
        "name": "时间刺客",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Ekko.png",
        "tier": 1,
        "rank": 2,
        "winRate": 52.242999999999995,
        "pickRate": 5.48393,
        "banRate": 4.72824
      },
      {
        "key": "katarina",
        "name": "不祥之刃",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Katarina.png",
        "tier": 1,
        "rank": 3,
        "winRate": 51.0668,
        "pickRate": 6.02628,
        "banRate": 12.998399999999998
      },
      {
        "key": "twistedfate",
        "name": "卡牌大师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/TwistedFate.png",
        "tier": 1,
        "rank": 4,
        "winRate": 50.6901,
        "pickRate": 6.97926,
        "banRate": 2.5450299999999997
      },
      {
        "key": "fizz",
        "name": "潮汐海灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Fizz.png",
        "tier": 2,
        "rank": 5,
        "winRate": 51.24419999999999,
        "pickRate": 4.722980000000001,
        "banRate": 7.11222
      },
      {
        "key": "lissandra",
        "name": "冰霜女巫",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Lissandra.png",
        "tier": 2,
        "rank": 6,
        "winRate": 50.9418,
        "pickRate": 5.33992,
        "banRate": 4.3696
      },
      {
        "key": "annie",
        "name": "黑暗之女",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Annie.png",
        "tier": 2,
        "rank": 7,
        "winRate": 52.328300000000006,
        "pickRate": 3.0405499999999996,
        "banRate": 0.9197479999999999
      },
      {
        "key": "yone",
        "name": "封魔剑魂",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Yone.png",
        "tier": 2,
        "rank": 8,
        "winRate": 49.947900000000004,
        "pickRate": 6.94393,
        "banRate": 13.2239
      },
      {
        "key": "yasuo",
        "name": "疾风剑豪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Yasuo.png",
        "tier": 2,
        "rank": 9,
        "winRate": 49.403999999999996,
        "pickRate": 7.61989,
        "banRate": 25.8038
      },
      {
        "key": "vladimir",
        "name": "猩红收割者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Vladimir.png",
        "tier": 2,
        "rank": 10,
        "winRate": 51.4126,
        "pickRate": 4.04913,
        "banRate": 6.558369999999999
      },
      {
        "key": "zed",
        "name": "影流之主",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Zed.png",
        "tier": 2,
        "rank": 11,
        "winRate": 49.3018,
        "pickRate": 7.700410000000001,
        "banRate": 25.512600000000003
      },
      {
        "key": "xerath",
        "name": "远古巫灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Xerath.png",
        "tier": 2,
        "rank": 12,
        "winRate": 51.2777,
        "pickRate": 3.9638199999999997,
        "banRate": 7.54388
      },
      {
        "key": "viktor",
        "name": "奥术先驱",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Viktor.png",
        "tier": 2,
        "rank": 13,
        "winRate": 49.3902,
        "pickRate": 7.799440000000001,
        "banRate": 8.29904
      },
      {
        "key": "galio",
        "name": "正义巨像",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Galio.png",
        "tier": 2,
        "rank": 14,
        "winRate": 50.5495,
        "pickRate": 4.75424,
        "banRate": 2.65956
      },
      {
        "key": "vex",
        "name": "愁云使者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Vex.png",
        "tier": 3,
        "rank": 15,
        "winRate": 51.810500000000005,
        "pickRate": 2.65416,
        "banRate": 3.8472399999999998
      },
      {
        "key": "lux",
        "name": "光辉女郎",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Lux.png",
        "tier": 3,
        "rank": 16,
        "winRate": 50.787499999999994,
        "pickRate": 3.8177999999999996,
        "banRate": 3.89812
      },
      {
        "key": "akali",
        "name": "离群之刺",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Akali.png",
        "tier": 3,
        "rank": 17,
        "winRate": 48.9003,
        "pickRate": 7.42953,
        "banRate": 19.0774
      },
      {
        "key": "hwei",
        "name": "异画师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Hwei.png",
        "tier": 3,
        "rank": 18,
        "winRate": 50.9462,
        "pickRate": 3.6351099999999996,
        "banRate": 2.2660199999999997
      },
      {
        "key": "malzahar",
        "name": "虚空先知",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Malzahar.png",
        "tier": 3,
        "rank": 19,
        "winRate": 49.9778,
        "pickRate": 4.610539999999999,
        "banRate": 8.66256
      },
      {
        "key": "leblanc",
        "name": "诡术妖姬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Leblanc.png",
        "tier": 3,
        "rank": 20,
        "winRate": 49.733,
        "pickRate": 4.70832,
        "banRate": 18.0927
      },
      {
        "key": "diana",
        "name": "皎月女神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Diana.png",
        "tier": 3,
        "rank": 21,
        "winRate": 50.756299999999996,
        "pickRate": 3.3328200000000003,
        "banRate": 3.3823499999999997
      },
      {
        "key": "syndra",
        "name": "暗黑元首",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Syndra.png",
        "tier": 3,
        "rank": 22,
        "winRate": 48.619,
        "pickRate": 7.33709,
        "banRate": 7.420590000000001
      },
      {
        "key": "sylas",
        "name": "解脱者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Sylas.png",
        "tier": 3,
        "rank": 23,
        "winRate": 48.5502,
        "pickRate": 6.4609700000000005,
        "banRate": 16.782700000000002
      },
      {
        "key": "locke",
        "name": "灰烬驱魔人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Locke.png",
        "tier": 3,
        "rank": 24,
        "winRate": 49.0962,
        "pickRate": 5.167540000000001,
        "banRate": 24.8991
      },
      {
        "key": "aurora",
        "name": "双界灵兔",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Aurora.png",
        "tier": 3,
        "rank": 25,
        "winRate": 51.1389,
        "pickRate": 2.60167,
        "banRate": 1.3973499999999999
      },
      {
        "key": "zoe",
        "name": "暮光星灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Zoe.png",
        "tier": 3,
        "rank": 26,
        "winRate": 50.5456,
        "pickRate": 3.04123,
        "banRate": 3.99321
      },
      {
        "key": "kassadin",
        "name": "虚空行者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Kassadin.png",
        "tier": 3,
        "rank": 27,
        "winRate": 50.1225,
        "pickRate": 3.42129,
        "banRate": 2.92155
      },
      {
        "key": "veigar",
        "name": "邪恶小法师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Veigar.png",
        "tier": 3,
        "rank": 28,
        "winRate": 50.287400000000005,
        "pickRate": 3.0945,
        "banRate": 0.89093
      },
      {
        "key": "aurelionsol",
        "name": "铸星龙王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/AurelionSol.png",
        "tier": 4,
        "rank": 29,
        "winRate": 51.005900000000004,
        "pickRate": 1.7204199999999998,
        "banRate": 0.624142
      },
      {
        "key": "velkoz",
        "name": "虚空之眼",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Velkoz.png",
        "tier": 4,
        "rank": 30,
        "winRate": 51.667300000000004,
        "pickRate": 1.2502499999999999,
        "banRate": 2.55023
      },
      {
        "key": "akshan",
        "name": "影哨",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Akshan.png",
        "tier": 4,
        "rank": 31,
        "winRate": 50.2982,
        "pickRate": 2.2852799999999998,
        "banRate": 2.1734
      },
      {
        "key": "talon",
        "name": "刀锋之影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Talon.png",
        "tier": 4,
        "rank": 32,
        "winRate": 50.80329999999999,
        "pickRate": 1.67724,
        "banRate": 8.93628
      },
      {
        "key": "anivia",
        "name": "冰晶凤凰",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Anivia.png",
        "tier": 4,
        "rank": 33,
        "winRate": 50.412800000000004,
        "pickRate": 2.08297,
        "banRate": 2.31869
      },
      {
        "key": "taliyah",
        "name": "岩雀",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Taliyah.png",
        "tier": 4,
        "rank": 34,
        "winRate": 49.5304,
        "pickRate": 2.49857,
        "banRate": 1.97781
      },
      {
        "key": "orianna",
        "name": "发条魔灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Orianna.png",
        "tier": 4,
        "rank": 35,
        "winRate": 47.8037,
        "pickRate": 4.56469,
        "banRate": 0.693742
      },
      {
        "key": "irelia",
        "name": "刀锋舞者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Irelia.png",
        "tier": 4,
        "rank": 36,
        "winRate": 48.7097,
        "pickRate": 2.52263,
        "banRate": 13.956
      },
      {
        "key": "riven",
        "name": "放逐之刃",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Riven.png",
        "tier": 4,
        "rank": 37,
        "winRate": 52.234700000000004,
        "pickRate": 0.599405,
        "banRate": 1.50766
      },
      {
        "key": "mel",
        "name": "流光镜影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Mel.png",
        "tier": 4,
        "rank": 38,
        "winRate": 49.365500000000004,
        "pickRate": 1.93248,
        "banRate": 4.99086
      },
      {
        "key": "swain",
        "name": "诺克萨斯统领",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Swain.png",
        "tier": 4,
        "rank": 39,
        "winRate": 51.7146,
        "pickRate": 0.6870700000000001,
        "banRate": 2.20023
      },
      {
        "key": "qiyana",
        "name": "元素女皇",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Qiyana.png",
        "tier": 4,
        "rank": 40,
        "winRate": 48.855,
        "pickRate": 2.02396,
        "banRate": 13.864799999999999
      },
      {
        "key": "azir",
        "name": "沙漠皇帝",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Azir.png",
        "tier": 4,
        "rank": 41,
        "winRate": 48.1792,
        "pickRate": 2.64087,
        "banRate": 0.49487200000000003
      },
      {
        "key": "pantheon",
        "name": "不屈之枪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Pantheon.png",
        "tier": 4,
        "rank": 42,
        "winRate": 50.565599999999996,
        "pickRate": 0.8699119999999999,
        "banRate": 3.24592
      },
      {
        "key": "naafiri",
        "name": "百裂冥犬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Naafiri.png",
        "tier": 4,
        "rank": 43,
        "winRate": 50.199400000000004,
        "pickRate": 0.864014,
        "banRate": 11.6332
      },
      {
        "key": "kayle",
        "name": "正义天使",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Kayle.png",
        "tier": 4,
        "rank": 44,
        "winRate": 51.193599999999996,
        "pickRate": 0.5383439999999999,
        "banRate": 1.77697
      },
      {
        "key": "malphite",
        "name": "熔岩巨兽",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Malphite.png",
        "tier": 4,
        "rank": 45,
        "winRate": 50.0337,
        "pickRate": 0.691851,
        "banRate": 17.4101
      },
      {
        "key": "sion",
        "name": "亡灵战神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Sion.png",
        "tier": 4,
        "rank": 46,
        "winRate": 50.4179,
        "pickRate": 0.664782,
        "banRate": 0.8284400000000001
      },
      {
        "key": "ziggs",
        "name": "爆破鬼才",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Ziggs.png",
        "tier": 5,
        "rank": 47,
        "winRate": 50.10679999999999,
        "pickRate": 0.6539170000000001,
        "banRate": 0.775106
      },
      {
        "key": "cassiopeia",
        "name": "魔蛇之拥",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Cassiopeia.png",
        "tier": 5,
        "rank": 48,
        "winRate": 47.6749,
        "pickRate": 1.32245,
        "banRate": 1.26319
      },
      {
        "key": "ryze",
        "name": "符文法师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Ryze.png",
        "tier": 5,
        "rank": 49,
        "winRate": 46.7873,
        "pickRate": 1.72474,
        "banRate": 0.29327200000000003
      },
      {
        "key": "brand",
        "name": "复仇焰魂",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Brand.png",
        "tier": 5,
        "rank": 50,
        "winRate": 49.399100000000004,
        "pickRate": 0.519191,
        "banRate": 2.41539
      },
      {
        "key": "ezreal",
        "name": "探险家",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Ezreal.png",
        "tier": 5,
        "rank": 51,
        "winRate": 43.3148,
        "pickRate": 4.08256,
        "banRate": 9.81693
      },
      {
        "key": "tristana",
        "name": "麦林炮手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Tristana.png",
        "tier": 5,
        "rank": 52,
        "winRate": 47.2213,
        "pickRate": 0.5697599999999999,
        "banRate": 3.5967800000000003
      },
      {
        "key": "smolder",
        "name": "炽炎雏龙",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Smolder.png",
        "tier": 5,
        "rank": 53,
        "winRate": 45.217600000000004,
        "pickRate": 0.522854,
        "banRate": 1.87283
      }
    ],
    "adc": [
      {
        "key": "xayah",
        "name": "逆羽",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Xayah.png",
        "tier": 1,
        "rank": 1,
        "winRate": 51.4327,
        "pickRate": 9.303469999999999,
        "banRate": 5.26448
      },
      {
        "key": "jhin",
        "name": "戏命师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Jhin.png",
        "tier": 1,
        "rank": 2,
        "winRate": 50.0422,
        "pickRate": 19.6367,
        "banRate": 3.37946
      },
      {
        "key": "kaisa",
        "name": "虚空之女",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Kaisa.png",
        "tier": 1,
        "rank": 3,
        "winRate": 49.7307,
        "pickRate": 21.7894,
        "banRate": 5.2923100000000005
      },
      {
        "key": "jinx",
        "name": "暴走萝莉",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Jinx.png",
        "tier": 1,
        "rank": 4,
        "winRate": 50.815,
        "pickRate": 9.727,
        "banRate": 3.58485
      },
      {
        "key": "smolder",
        "name": "炽炎雏龙",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Smolder.png",
        "tier": 2,
        "rank": 5,
        "winRate": 51.08089999999999,
        "pickRate": 5.74821,
        "banRate": 1.9477399999999998
      },
      {
        "key": "twitch",
        "name": "瘟疫之源",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Twitch.png",
        "tier": 2,
        "rank": 6,
        "winRate": 51.1598,
        "pickRate": 5.15238,
        "banRate": 8.04686
      },
      {
        "key": "velkoz",
        "name": "虚空之眼",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Velkoz.png",
        "tier": 2,
        "rank": 7,
        "winRate": 53.6246,
        "pickRate": 1.00774,
        "banRate": 2.52941
      },
      {
        "key": "missfortune",
        "name": "赏金猎人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/MissFortune.png",
        "tier": 2,
        "rank": 8,
        "winRate": 50.6784,
        "pickRate": 7.257370000000001,
        "banRate": 1.3637700000000001
      },
      {
        "key": "kogmaw",
        "name": "深渊巨口",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/KogMaw.png",
        "tier": 2,
        "rank": 9,
        "winRate": 52.3681,
        "pickRate": 2.35948,
        "banRate": 0.8253140000000001
      },
      {
        "key": "zeri",
        "name": "祖安花火",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Zeri.png",
        "tier": 2,
        "rank": 10,
        "winRate": 51.1764,
        "pickRate": 4.8111500000000005,
        "banRate": 1.11707
      },
      {
        "key": "swain",
        "name": "诺克萨斯统领",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Swain.png",
        "tier": 3,
        "rank": 11,
        "winRate": 53.0338,
        "pickRate": 1.05469,
        "banRate": 2.21462
      },
      {
        "key": "yunara",
        "name": "不破之誓",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Yunara.png",
        "tier": 3,
        "rank": 12,
        "winRate": 49.4888,
        "pickRate": 10.4062,
        "banRate": 5.67299
      },
      {
        "key": "corki",
        "name": "英勇投弹手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Corki.png",
        "tier": 3,
        "rank": 13,
        "winRate": 50.4678,
        "pickRate": 5.67476,
        "banRate": 1.26759
      },
      {
        "key": "sivir",
        "name": "战争女神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Sivir.png",
        "tier": 3,
        "rank": 14,
        "winRate": 50.7992,
        "pickRate": 4.47574,
        "banRate": 1.8587099999999999
      },
      {
        "key": "karthus",
        "name": "死亡颂唱者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Karthus.png",
        "tier": 3,
        "rank": 15,
        "winRate": 53.5964,
        "pickRate": 0.6206889999999999,
        "banRate": 0.9191269999999999
      },
      {
        "key": "hwei",
        "name": "异画师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Hwei.png",
        "tier": 3,
        "rank": 16,
        "winRate": 52.950399999999995,
        "pickRate": 0.921591,
        "banRate": 2.21699
      },
      {
        "key": "aurelionsol",
        "name": "铸星龙王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/AurelionSol.png",
        "tier": 4,
        "rank": 17,
        "winRate": 53.3309,
        "pickRate": 0.668323,
        "banRate": 0.6077250000000001
      },
      {
        "key": "yasuo",
        "name": "疾风剑豪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Yasuo.png",
        "tier": 4,
        "rank": 18,
        "winRate": 51.1211,
        "pickRate": 1.93481,
        "banRate": 25.685999999999996
      },
      {
        "key": "aphelios",
        "name": "残月之肃",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Aphelios.png",
        "tier": 4,
        "rank": 19,
        "winRate": 49.7847,
        "pickRate": 5.853549999999999,
        "banRate": 2.6632200000000004
      },
      {
        "key": "ashe",
        "name": "寒冰射手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Ashe.png",
        "tier": 4,
        "rank": 20,
        "winRate": 49.7715,
        "pickRate": 5.7384699999999995,
        "banRate": 1.6036000000000001
      },
      {
        "key": "tristana",
        "name": "麦林炮手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Tristana.png",
        "tier": 4,
        "rank": 21,
        "winRate": 49.925000000000004,
        "pickRate": 5.13713,
        "banRate": 3.7345099999999998
      },
      {
        "key": "veigar",
        "name": "邪恶小法师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Veigar.png",
        "tier": 4,
        "rank": 22,
        "winRate": 52.4589,
        "pickRate": 0.941032,
        "banRate": 0.873297
      },
      {
        "key": "caitlyn",
        "name": "皮城女警",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Caitlyn.png",
        "tier": 4,
        "rank": 23,
        "winRate": 48.4109,
        "pickRate": 11.051,
        "banRate": 19.0387
      },
      {
        "key": "lucian",
        "name": "圣枪游侠",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Lucian.png",
        "tier": 4,
        "rank": 24,
        "winRate": 49.118,
        "pickRate": 7.8759,
        "banRate": 2.1417800000000002
      },
      {
        "key": "viktor",
        "name": "奥术先驱",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Viktor.png",
        "tier": 4,
        "rank": 25,
        "winRate": 51.765499999999996,
        "pickRate": 1.25481,
        "banRate": 8.25373
      },
      {
        "key": "ziggs",
        "name": "爆破鬼才",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Ziggs.png",
        "tier": 4,
        "rank": 26,
        "winRate": 51.0223,
        "pickRate": 2.26804,
        "banRate": 0.805197
      },
      {
        "key": "lux",
        "name": "光辉女郎",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Lux.png",
        "tier": 5,
        "rank": 27,
        "winRate": 52.44760000000001,
        "pickRate": 0.737679,
        "banRate": 3.78946
      },
      {
        "key": "katarina",
        "name": "不祥之刃",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Katarina.png",
        "tier": 5,
        "rank": 28,
        "winRate": 52.1419,
        "pickRate": 0.8371989999999999,
        "banRate": 12.6865
      },
      {
        "key": "draven",
        "name": "荣耀行刑官",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Draven.png",
        "tier": 5,
        "rank": 29,
        "winRate": 49.810900000000004,
        "pickRate": 3.78924,
        "banRate": 15.155
      },
      {
        "key": "nilah",
        "name": "不羁之悦",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Nilah.png",
        "tier": 5,
        "rank": 30,
        "winRate": 51.926899999999996,
        "pickRate": 0.972983,
        "banRate": 1.72133
      },
      {
        "key": "samira",
        "name": "沙漠玫瑰",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Samira.png",
        "tier": 5,
        "rank": 31,
        "winRate": 49.8955,
        "pickRate": 3.53785,
        "banRate": 5.16268
      },
      {
        "key": "ezreal",
        "name": "探险家",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Ezreal.png",
        "tier": 5,
        "rank": 32,
        "winRate": 46.8296,
        "pickRate": 18.157,
        "banRate": 9.91363
      },
      {
        "key": "mel",
        "name": "流光镜影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Mel.png",
        "tier": 5,
        "rank": 33,
        "winRate": 51.390499999999996,
        "pickRate": 1.0326,
        "banRate": 4.9095699999999995
      },
      {
        "key": "vayne",
        "name": "暗夜猎手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Vayne.png",
        "tier": 5,
        "rank": 34,
        "winRate": 49.2784,
        "pickRate": 3.66144,
        "banRate": 3.70093
      },
      {
        "key": "kalista",
        "name": "复仇之矛",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Kalista.png",
        "tier": 5,
        "rank": 35,
        "winRate": 49.2672,
        "pickRate": 3.67696,
        "banRate": 2.4029700000000003
      },
      {
        "key": "varus",
        "name": "惩戒之箭",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Varus.png",
        "tier": 5,
        "rank": 36,
        "winRate": 49.509,
        "pickRate": 3.10607,
        "banRate": 0.701629
      },
      {
        "key": "xerath",
        "name": "远古巫灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Xerath.png",
        "tier": 5,
        "rank": 37,
        "winRate": 51.4006,
        "pickRate": 0.61046,
        "banRate": 7.36449
      },
      {
        "key": "syndra",
        "name": "暗黑元首",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Syndra.png",
        "tier": 5,
        "rank": 38,
        "winRate": 49.7164,
        "pickRate": 0.706252,
        "banRate": 7.284409999999999
      }
    ],
    "support": [
      {
        "key": "thresh",
        "name": "魂锁典狱长",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Thresh.png",
        "tier": 1,
        "rank": 1,
        "winRate": 50.963,
        "pickRate": 13.2146,
        "banRate": 11.6086
      },
      {
        "key": "leona",
        "name": "曙光女神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Leona.png",
        "tier": 1,
        "rank": 2,
        "winRate": 51.6283,
        "pickRate": 8.302610000000001,
        "banRate": 10.4816
      },
      {
        "key": "nami",
        "name": "唤潮鲛姬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Nami.png",
        "tier": 1,
        "rank": 3,
        "winRate": 51.0402,
        "pickRate": 10.1989,
        "banRate": 1.27343
      },
      {
        "key": "blitzcrank",
        "name": "蒸汽机器人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Blitzcrank.png",
        "tier": 1,
        "rank": 4,
        "winRate": 51.1622,
        "pickRate": 7.73842,
        "banRate": 16.5107
      },
      {
        "key": "alistar",
        "name": "牛头酋长",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Alistar.png",
        "tier": 1,
        "rank": 5,
        "winRate": 51.242399999999996,
        "pickRate": 6.992329999999999,
        "banRate": 2.97265
      },
      {
        "key": "braum",
        "name": "弗雷尔卓德之心",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Braum.png",
        "tier": 2,
        "rank": 6,
        "winRate": 51.637,
        "pickRate": 4.96543,
        "banRate": 6.18021
      },
      {
        "key": "senna",
        "name": "涤魂圣枪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Senna.png",
        "tier": 2,
        "rank": 7,
        "winRate": 51.32600000000001,
        "pickRate": 5.8028900000000005,
        "banRate": 1.35809
      },
      {
        "key": "lulu",
        "name": "仙灵女巫",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Lulu.png",
        "tier": 2,
        "rank": 8,
        "winRate": 49.7008,
        "pickRate": 11.8987,
        "banRate": 16.3372
      },
      {
        "key": "rell",
        "name": "镕铁少女",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Rell.png",
        "tier": 2,
        "rank": 9,
        "winRate": 51.8472,
        "pickRate": 3.86475,
        "banRate": 1.36837
      },
      {
        "key": "sona",
        "name": "琴瑟仙女",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Sona.png",
        "tier": 2,
        "rank": 10,
        "winRate": 51.641400000000004,
        "pickRate": 4.1446,
        "banRate": 0.278968
      },
      {
        "key": "rakan",
        "name": "幻翎",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Rakan.png",
        "tier": 2,
        "rank": 11,
        "winRate": 51.1701,
        "pickRate": 4.88763,
        "banRate": 0.438902
      },
      {
        "key": "seraphine",
        "name": "星籁歌姬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Seraphine.png",
        "tier": 2,
        "rank": 12,
        "winRate": 50.486,
        "pickRate": 6.828529999999999,
        "banRate": 4.6597100000000005
      },
      {
        "key": "nautilus",
        "name": "深海泰坦",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Nautilus.png",
        "tier": 2,
        "rank": 13,
        "winRate": 49.4054,
        "pickRate": 10.969199999999999,
        "banRate": 16.7628
      },
      {
        "key": "janna",
        "name": "风暴之怒",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Janna.png",
        "tier": 2,
        "rank": 14,
        "winRate": 51.3454,
        "pickRate": 4.23764,
        "banRate": 1.0790199999999999
      },
      {
        "key": "soraka",
        "name": "众星之子",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Soraka.png",
        "tier": 2,
        "rank": 15,
        "winRate": 51.012800000000006,
        "pickRate": 4.42495,
        "banRate": 2.1365700000000003
      },
      {
        "key": "zilean",
        "name": "时光守护者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Zilean.png",
        "tier": 2,
        "rank": 16,
        "winRate": 51.7186,
        "pickRate": 2.94374,
        "banRate": 1.8758000000000001
      },
      {
        "key": "milio",
        "name": "明烛",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Milio.png",
        "tier": 2,
        "rank": 17,
        "winRate": 50.373000000000005,
        "pickRate": 5.83442,
        "banRate": 4.09056
      },
      {
        "key": "velkoz",
        "name": "虚空之眼",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Velkoz.png",
        "tier": 2,
        "rank": 18,
        "winRate": 50.821600000000004,
        "pickRate": 3.2921699999999996,
        "banRate": 2.57897
      },
      {
        "key": "pyke",
        "name": "血港鬼影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Pyke.png",
        "tier": 2,
        "rank": 19,
        "winRate": 49.507400000000004,
        "pickRate": 5.67028,
        "banRate": 24.5775
      },
      {
        "key": "taric",
        "name": "瓦洛兰之盾",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Taric.png",
        "tier": 3,
        "rank": 20,
        "winRate": 52.5792,
        "pickRate": 1.13436,
        "banRate": 0.22551
      },
      {
        "key": "karma",
        "name": "天启者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Karma.png",
        "tier": 3,
        "rank": 21,
        "winRate": 48.6036,
        "pickRate": 7.94306,
        "banRate": 3.4528999999999996
      },
      {
        "key": "lux",
        "name": "光辉女郎",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Lux.png",
        "tier": 3,
        "rank": 22,
        "winRate": 48.9454,
        "pickRate": 6.09288,
        "banRate": 3.90085
      },
      {
        "key": "maokai",
        "name": "扭曲树精",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Maokai.png",
        "tier": 3,
        "rank": 23,
        "winRate": 51.276500000000006,
        "pickRate": 1.80859,
        "banRate": 0.19576900000000003
      },
      {
        "key": "bard",
        "name": "星界游神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Bard.png",
        "tier": 3,
        "rank": 24,
        "winRate": 49.5685,
        "pickRate": 4.52784,
        "banRate": 1.7878100000000001
      },
      {
        "key": "morgana",
        "name": "堕落天使",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Morgana.png",
        "tier": 3,
        "rank": 25,
        "winRate": 49.545,
        "pickRate": 3.9672600000000005,
        "banRate": 17.183
      },
      {
        "key": "zyra",
        "name": "荆棘之兴",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Zyra.png",
        "tier": 3,
        "rank": 26,
        "winRate": 50.3522,
        "pickRate": 2.64366,
        "banRate": 5.17204
      },
      {
        "key": "galio",
        "name": "正义巨像",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Galio.png",
        "tier": 3,
        "rank": 27,
        "winRate": 51.6163,
        "pickRate": 1.3024499999999999,
        "banRate": 2.6102
      },
      {
        "key": "poppy",
        "name": "圣锤之毅",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Poppy.png",
        "tier": 3,
        "rank": 28,
        "winRate": 50.669399999999996,
        "pickRate": 1.78454,
        "banRate": 3.32818
      },
      {
        "key": "renata",
        "name": "炼金男爵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Renata.png",
        "tier": 3,
        "rank": 29,
        "winRate": 50.2177,
        "pickRate": 1.94231,
        "banRate": 0.467414
      },
      {
        "key": "yuumi",
        "name": "魔法猫咪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Yuumi.png",
        "tier": 3,
        "rank": 30,
        "winRate": 47.9297,
        "pickRate": 5.64272,
        "banRate": 8.743030000000001
      },
      {
        "key": "amumu",
        "name": "殇之木乃伊",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Amumu.png",
        "tier": 3,
        "rank": 31,
        "winRate": 51.7146,
        "pickRate": 0.6810820000000001,
        "banRate": 0.9174329999999999
      },
      {
        "key": "tahmkench",
        "name": "河流之王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/TahmKench.png",
        "tier": 3,
        "rank": 32,
        "winRate": 49.4396,
        "pickRate": 2.12048,
        "banRate": 2.12924
      },
      {
        "key": "brand",
        "name": "复仇焰魂",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Brand.png",
        "tier": 4,
        "rank": 33,
        "winRate": 49.1135,
        "pickRate": 2.0612399999999997,
        "banRate": 2.4739400000000002
      },
      {
        "key": "xerath",
        "name": "远古巫灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Xerath.png",
        "tier": 4,
        "rank": 34,
        "winRate": 48.417100000000005,
        "pickRate": 2.7584500000000003,
        "banRate": 7.540030000000001
      },
      {
        "key": "pantheon",
        "name": "不屈之枪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Pantheon.png",
        "tier": 4,
        "rank": 35,
        "winRate": 47.996100000000006,
        "pickRate": 3.3334200000000003,
        "banRate": 3.30425
      },
      {
        "key": "elise",
        "name": "蜘蛛女皇",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Elise.png",
        "tier": 4,
        "rank": 36,
        "winRate": 50.566100000000006,
        "pickRate": 0.775007,
        "banRate": 1.9708400000000001
      },
      {
        "key": "neeko",
        "name": "万花通灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Neeko.png",
        "tier": 4,
        "rank": 37,
        "winRate": 48.7172,
        "pickRate": 2.1429799999999997,
        "banRate": 0.8661800000000001
      },
      {
        "key": "swain",
        "name": "诺克萨斯统领",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Swain.png",
        "tier": 4,
        "rank": 38,
        "winRate": 47.943400000000004,
        "pickRate": 2.86897,
        "banRate": 2.2594
      },
      {
        "key": "hwei",
        "name": "异画师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Hwei.png",
        "tier": 4,
        "rank": 39,
        "winRate": 49.7501,
        "pickRate": 0.606157,
        "banRate": 2.20349
      },
      {
        "key": "shaco",
        "name": "恶魔小丑",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Shaco.png",
        "tier": 5,
        "rank": 40,
        "winRate": 47.7098,
        "pickRate": 1.1327800000000001,
        "banRate": 17.738899999999997
      },
      {
        "key": "sylas",
        "name": "解脱者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Sylas.png",
        "tier": 5,
        "rank": 41,
        "winRate": 47.389900000000004,
        "pickRate": 1.22854,
        "banRate": 16.482
      },
      {
        "key": "leblanc",
        "name": "诡术妖姬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Leblanc.png",
        "tier": 5,
        "rank": 42,
        "winRate": 48.367399999999996,
        "pickRate": 0.7326520000000001,
        "banRate": 17.5682
      },
      {
        "key": "zoe",
        "name": "暮光星灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Zoe.png",
        "tier": 5,
        "rank": 43,
        "winRate": 47.7702,
        "pickRate": 0.952568,
        "banRate": 3.92619
      },
      {
        "key": "shen",
        "name": "暮光之眼",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Shen.png",
        "tier": 5,
        "rank": 44,
        "winRate": 48.4064,
        "pickRate": 0.626829,
        "banRate": 0.656956
      },
      {
        "key": "camille",
        "name": "青钢影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Camille.png",
        "tier": 5,
        "rank": 45,
        "winRate": 46.954,
        "pickRate": 1.32833,
        "banRate": 1.79919
      },
      {
        "key": "ashe",
        "name": "寒冰射手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.23.1/champion/Ashe.png",
        "tier": 5,
        "rank": 46,
        "winRate": 44.5031,
        "pickRate": 0.860379,
        "banRate": 1.56243
      }
    ]
  }
};
