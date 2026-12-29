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
  "updatedAt": "2026-12-29T02:49:41.868Z",
  "positions": {
    "top": [
      {
        "key": "malphite",
        "name": "熔岩巨兽",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Malphite.png",
        "tier": 1,
        "rank": 1,
        "winRate": 51.363499999999995,
        "pickRate": 6.9736199999999995,
        "banRate": 18.1832
      },
      {
        "key": "garen",
        "name": "德玛西亚之力",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Garen.png",
        "tier": 1,
        "rank": 2,
        "winRate": 50.6999,
        "pickRate": 7.388599999999999,
        "banRate": 5.34626
      },
      {
        "key": "kayle",
        "name": "正义天使",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Kayle.png",
        "tier": 2,
        "rank": 3,
        "winRate": 52.049,
        "pickRate": 2.55274,
        "banRate": 1.7552600000000003
      },
      {
        "key": "camille",
        "name": "青钢影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Camille.png",
        "tier": 2,
        "rank": 4,
        "winRate": 50.7946,
        "pickRate": 4.67247,
        "banRate": 1.92985
      },
      {
        "key": "fiora",
        "name": "无双剑姬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Fiora.png",
        "tier": 2,
        "rank": 5,
        "winRate": 50.68319999999999,
        "pickRate": 4.7754900000000005,
        "banRate": 6.78184
      },
      {
        "key": "zaahen",
        "name": "不落魔锋",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Zaahen.png",
        "tier": 2,
        "rank": 6,
        "winRate": 51.0868,
        "pickRate": 3.85287,
        "banRate": 1.5963
      },
      {
        "key": "gangplank",
        "name": "海洋之灾",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Gangplank.png",
        "tier": 2,
        "rank": 7,
        "winRate": 50.453,
        "pickRate": 5.24227,
        "banRate": 9.39753
      },
      {
        "key": "darius",
        "name": "诺克萨斯之手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Darius.png",
        "tier": 2,
        "rank": 8,
        "winRate": 49.8572,
        "pickRate": 6.7780499999999995,
        "banRate": 14.082
      },
      {
        "key": "sett",
        "name": "腕豪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Sett.png",
        "tier": 2,
        "rank": 9,
        "winRate": 50.416700000000006,
        "pickRate": 5.34667,
        "banRate": 2.58848
      },
      {
        "key": "shen",
        "name": "暮光之眼",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Shen.png",
        "tier": 2,
        "rank": 10,
        "winRate": 51.3154,
        "pickRate": 3.18865,
        "banRate": 0.603108
      },
      {
        "key": "ornn",
        "name": "山隐之焰",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Ornn.png",
        "tier": 2,
        "rank": 11,
        "winRate": 51.153400000000005,
        "pickRate": 3.4263799999999995,
        "banRate": 0.49342800000000003
      },
      {
        "key": "mordekaiser",
        "name": "铁铠冥魂",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Mordekaiser.png",
        "tier": 2,
        "rank": 12,
        "winRate": 50.246199999999995,
        "pickRate": 5.0864899999999995,
        "banRate": 7.80952
      },
      {
        "key": "aatrox",
        "name": "暗裔剑魔",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Aatrox.png",
        "tier": 3,
        "rank": 13,
        "winRate": 49.6867,
        "pickRate": 6.51305,
        "banRate": 6.9151299999999996
      },
      {
        "key": "irelia",
        "name": "刀锋舞者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Irelia.png",
        "tier": 3,
        "rank": 14,
        "winRate": 50.18860000000001,
        "pickRate": 4.40677,
        "banRate": 14.5261
      },
      {
        "key": "teemo",
        "name": "迅捷斥候",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Teemo.png",
        "tier": 3,
        "rank": 15,
        "winRate": 50.547799999999995,
        "pickRate": 3.79291,
        "banRate": 6.81731
      },
      {
        "key": "olaf",
        "name": "狂战士",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Olaf.png",
        "tier": 3,
        "rank": 16,
        "winRate": 50.795199999999994,
        "pickRate": 3.37675,
        "banRate": 4.097300000000001
      },
      {
        "key": "singed",
        "name": "炼金术士",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Singed.png",
        "tier": 3,
        "rank": 17,
        "winRate": 51.5418,
        "pickRate": 2.19271,
        "banRate": 0.66675
      },
      {
        "key": "sion",
        "name": "亡灵战神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Sion.png",
        "tier": 3,
        "rank": 18,
        "winRate": 50.468199999999996,
        "pickRate": 3.4794199999999997,
        "banRate": 6.27519
      },
      {
        "key": "renekton",
        "name": "荒漠屠夫",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Renekton.png",
        "tier": 3,
        "rank": 19,
        "winRate": 49.6314,
        "pickRate": 5.77019,
        "banRate": 4.4238
      },
      {
        "key": "jax",
        "name": "武器大师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Jax.png",
        "tier": 3,
        "rank": 20,
        "winRate": 49.3229,
        "pickRate": 6.29471,
        "banRate": 10.1761
      },
      {
        "key": "yone",
        "name": "封魔剑魂",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Yone.png",
        "tier": 3,
        "rank": 21,
        "winRate": 48.9717,
        "pickRate": 6.86555,
        "banRate": 13.0724
      },
      {
        "key": "nasus",
        "name": "沙漠死神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Nasus.png",
        "tier": 3,
        "rank": 22,
        "winRate": 50.4563,
        "pickRate": 3.20669,
        "banRate": 5.90301
      },
      {
        "key": "drmundo",
        "name": "祖安狂人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/DrMundo.png",
        "tier": 3,
        "rank": 23,
        "winRate": 50.1533,
        "pickRate": 3.5669199999999996,
        "banRate": 2.47495
      },
      {
        "key": "chogath",
        "name": "虚空恐惧",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Chogath.png",
        "tier": 3,
        "rank": 24,
        "winRate": 50.4969,
        "pickRate": 2.7236599999999997,
        "banRate": 6.6332
      },
      {
        "key": "urgot",
        "name": "无畏战车",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Urgot.png",
        "tier": 3,
        "rank": 25,
        "winRate": 50.934999999999995,
        "pickRate": 2.1682900000000003,
        "banRate": 0.7630859999999999
      },
      {
        "key": "pantheon",
        "name": "不屈之枪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Pantheon.png",
        "tier": 3,
        "rank": 26,
        "winRate": 50.062,
        "pickRate": 3.37461,
        "banRate": 3.17409
      },
      {
        "key": "warwick",
        "name": "祖安怒兽",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Warwick.png",
        "tier": 3,
        "rank": 27,
        "winRate": 51.4706,
        "pickRate": 1.53746,
        "banRate": 1.56241
      },
      {
        "key": "illaoi",
        "name": "海兽祭司",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Illaoi.png",
        "tier": 3,
        "rank": 28,
        "winRate": 50.571,
        "pickRate": 2.53462,
        "banRate": 5.52295
      },
      {
        "key": "kled",
        "name": "暴怒骑士",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Kled.png",
        "tier": 3,
        "rank": 29,
        "winRate": 51.2599,
        "pickRate": 1.7362099999999998,
        "banRate": 0.892352
      },
      {
        "key": "gwen",
        "name": "灵罗娃娃",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Gwen.png",
        "tier": 3,
        "rank": 30,
        "winRate": 50.288,
        "pickRate": 2.82037,
        "banRate": 3.84226
      },
      {
        "key": "kennen",
        "name": "狂暴之心",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Kennen.png",
        "tier": 3,
        "rank": 31,
        "winRate": 50.3895,
        "pickRate": 2.51144,
        "banRate": 2.08983
      },
      {
        "key": "tryndamere",
        "name": "蛮族之王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Tryndamere.png",
        "tier": 3,
        "rank": 32,
        "winRate": 50.18860000000001,
        "pickRate": 2.80732,
        "banRate": 2.62825
      },
      {
        "key": "akali",
        "name": "离群之刺",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Akali.png",
        "tier": 3,
        "rank": 33,
        "winRate": 49.5531,
        "pickRate": 3.10586,
        "banRate": 19.9331
      },
      {
        "key": "volibear",
        "name": "不灭狂雷",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Volibear.png",
        "tier": 3,
        "rank": 34,
        "winRate": 49.2551,
        "pickRate": 4.21897,
        "banRate": 2.07641
      },
      {
        "key": "gnar",
        "name": "迷失之牙",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Gnar.png",
        "tier": 3,
        "rank": 35,
        "winRate": 49.3531,
        "pickRate": 3.93016,
        "banRate": 1.53656
      },
      {
        "key": "gragas",
        "name": "酒桶",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Gragas.png",
        "tier": 4,
        "rank": 36,
        "winRate": 49.8876,
        "pickRate": 2.46493,
        "banRate": 0.840226
      },
      {
        "key": "quinn",
        "name": "德玛西亚之翼",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Quinn.png",
        "tier": 4,
        "rank": 37,
        "winRate": 51.301399999999994,
        "pickRate": 1.01782,
        "banRate": 0.9634429999999999
      },
      {
        "key": "anivia",
        "name": "冰晶凤凰",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Anivia.png",
        "tier": 4,
        "rank": 38,
        "winRate": 51.83950000000001,
        "pickRate": 0.724015,
        "banRate": 2.26785
      },
      {
        "key": "riven",
        "name": "放逐之刃",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Riven.png",
        "tier": 4,
        "rank": 39,
        "winRate": 49.4356,
        "pickRate": 2.77122,
        "banRate": 1.62082
      },
      {
        "key": "yasuo",
        "name": "疾风剑豪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Yasuo.png",
        "tier": 4,
        "rank": 40,
        "winRate": 48.6986,
        "pickRate": 2.94027,
        "banRate": 26.7486
      },
      {
        "key": "zac",
        "name": "生化魔人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Zac.png",
        "tier": 4,
        "rank": 41,
        "winRate": 52.182300000000005,
        "pickRate": 0.536208,
        "banRate": 1.01599
      },
      {
        "key": "zed",
        "name": "影流之主",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Zed.png",
        "tier": 4,
        "rank": 42,
        "winRate": 50.6244,
        "pickRate": 0.9151410000000001,
        "banRate": 24.7204
      },
      {
        "key": "poppy",
        "name": "圣锤之毅",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Poppy.png",
        "tier": 4,
        "rank": 43,
        "winRate": 50.6942,
        "pickRate": 1.12451,
        "banRate": 3.3906199999999997
      },
      {
        "key": "yorick",
        "name": "牧魂人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Yorick.png",
        "tier": 4,
        "rank": 44,
        "winRate": 48.9285,
        "pickRate": 3.07149,
        "banRate": 5.66374
      },
      {
        "key": "tahmkench",
        "name": "河流之王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/TahmKench.png",
        "tier": 4,
        "rank": 45,
        "winRate": 49.944,
        "pickRate": 1.6480700000000001,
        "banRate": 2.1425799999999997
      },
      {
        "key": "ambessa",
        "name": "铁血狼母",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Ambessa.png",
        "tier": 4,
        "rank": 46,
        "winRate": 48.295500000000004,
        "pickRate": 4.00152,
        "banRate": 4.58644
      },
      {
        "key": "ryze",
        "name": "符文法师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Ryze.png",
        "tier": 4,
        "rank": 47,
        "winRate": 51.026,
        "pickRate": 0.824123,
        "banRate": 0.425472
      },
      {
        "key": "jayce",
        "name": "未来守护者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Jayce.png",
        "tier": 4,
        "rank": 48,
        "winRate": 47.5214,
        "pickRate": 5.48144,
        "banRate": 8.59917
      },
      {
        "key": "lissandra",
        "name": "冰霜女巫",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Lissandra.png",
        "tier": 4,
        "rank": 49,
        "winRate": 51.4184,
        "pickRate": 0.5106689999999999,
        "banRate": 4.31874
      },
      {
        "key": "vayne",
        "name": "暗夜猎手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Vayne.png",
        "tier": 4,
        "rank": 50,
        "winRate": 48.886,
        "pickRate": 2.0866800000000003,
        "banRate": 4.457669999999999
      },
      {
        "key": "sylas",
        "name": "解脱者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Sylas.png",
        "tier": 4,
        "rank": 51,
        "winRate": 49.5573,
        "pickRate": 1.09842,
        "banRate": 16.5911
      },
      {
        "key": "vladimir",
        "name": "猩红收割者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Vladimir.png",
        "tier": 4,
        "rank": 52,
        "winRate": 49.5042,
        "pickRate": 1.2834,
        "banRate": 6.905029999999999
      },
      {
        "key": "aurora",
        "name": "双界灵兔",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Aurora.png",
        "tier": 5,
        "rank": 53,
        "winRate": 50.4961,
        "pickRate": 0.674697,
        "banRate": 1.46509
      },
      {
        "key": "trundle",
        "name": "巨魔之王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Trundle.png",
        "tier": 5,
        "rank": 54,
        "winRate": 48.9367,
        "pickRate": 1.6121699999999999,
        "banRate": 0.463304
      },
      {
        "key": "ksante",
        "name": "纳祖芒荣耀",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/KSante.png",
        "tier": 5,
        "rank": 55,
        "winRate": 47.299400000000006,
        "pickRate": 3.86713,
        "banRate": 2.6505
      },
      {
        "key": "heimerdinger",
        "name": "大发明家",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Heimerdinger.png",
        "tier": 5,
        "rank": 56,
        "winRate": 49.4346,
        "pickRate": 1.1382700000000001,
        "banRate": 2.0917399999999997
      },
      {
        "key": "maokai",
        "name": "扭曲树精",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Maokai.png",
        "tier": 5,
        "rank": 57,
        "winRate": 50.474,
        "pickRate": 0.544923,
        "banRate": 0.178728
      },
      {
        "key": "monkeyking",
        "name": "齐天大圣",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/MonkeyKing.png",
        "tier": 5,
        "rank": 58,
        "winRate": 49.6312,
        "pickRate": 0.786406,
        "banRate": 4.25665
      },
      {
        "key": "rumble",
        "name": "机械公敌",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Rumble.png",
        "tier": 5,
        "rank": 59,
        "winRate": 48.153600000000004,
        "pickRate": 1.5379500000000002,
        "banRate": 0.559979
      },
      {
        "key": "malzahar",
        "name": "虚空先知",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Malzahar.png",
        "tier": 5,
        "rank": 60,
        "winRate": 49.758599999999994,
        "pickRate": 0.526022,
        "banRate": 8.37704
      },
      {
        "key": "swain",
        "name": "诺克萨斯统领",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Swain.png",
        "tier": 5,
        "rank": 61,
        "winRate": 49.4982,
        "pickRate": 0.5606800000000001,
        "banRate": 2.12553
      },
      {
        "key": "udyr",
        "name": "兽灵行者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Udyr.png",
        "tier": 5,
        "rank": 62,
        "winRate": 47.8687,
        "pickRate": 0.5334669999999999,
        "banRate": 0.945141
      },
      {
        "key": "varus",
        "name": "惩戒之箭",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Varus.png",
        "tier": 5,
        "rank": 63,
        "winRate": 46.434999999999995,
        "pickRate": 0.607112,
        "banRate": 1.43719
      }
    ],
    "jungle": [
      {
        "key": "sion",
        "name": "亡灵战神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Sion.png",
        "tier": 0,
        "rank": 1,
        "winRate": 54.027800000000006,
        "pickRate": 5.2857899999999995,
        "banRate": 6.27889
      },
      {
        "key": "jarvaniv",
        "name": "德玛西亚皇子",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/JarvanIV.png",
        "tier": 1,
        "rank": 2,
        "winRate": 50.5423,
        "pickRate": 8.38728,
        "banRate": 2.3872500000000003
      },
      {
        "key": "lillia",
        "name": "含羞蓓蕾",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Lillia.png",
        "tier": 1,
        "rank": 3,
        "winRate": 51.620999999999995,
        "pickRate": 4.81185,
        "banRate": 6.61308
      },
      {
        "key": "leesin",
        "name": "盲僧",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/LeeSin.png",
        "tier": 1,
        "rank": 4,
        "winRate": 48.798,
        "pickRate": 13.132299999999999,
        "banRate": 16.278699999999997
      },
      {
        "key": "chogath",
        "name": "虚空恐惧",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Chogath.png",
        "tier": 1,
        "rank": 5,
        "winRate": 51.3459,
        "pickRate": 4.33311,
        "banRate": 6.63974
      },
      {
        "key": "monkeyking",
        "name": "齐天大圣",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/MonkeyKing.png",
        "tier": 1,
        "rank": 6,
        "winRate": 50.9371,
        "pickRate": 4.9105099999999995,
        "banRate": 4.334289999999999
      },
      {
        "key": "viego",
        "name": "破败之王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Viego.png",
        "tier": 1,
        "rank": 7,
        "winRate": 49.6435,
        "pickRate": 8.43367,
        "banRate": 6.54391
      },
      {
        "key": "nocturne",
        "name": "永恒梦魇",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Nocturne.png",
        "tier": 2,
        "rank": 8,
        "winRate": 50.5366,
        "pickRate": 4.95606,
        "banRate": 8.67261
      },
      {
        "key": "belveth",
        "name": "虚空女皇",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Belveth.png",
        "tier": 2,
        "rank": 9,
        "winRate": 51.5241,
        "pickRate": 2.97524,
        "banRate": 4.88159
      },
      {
        "key": "graves",
        "name": "法外狂徒",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Graves.png",
        "tier": 2,
        "rank": 10,
        "winRate": 49.3402,
        "pickRate": 7.75251,
        "banRate": 7.62669
      },
      {
        "key": "shyvana",
        "name": "龙血武姬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Shyvana.png",
        "tier": 2,
        "rank": 11,
        "winRate": 51.115,
        "pickRate": 3.32759,
        "banRate": 3.6735499999999996
      },
      {
        "key": "sylas",
        "name": "解脱者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Sylas.png",
        "tier": 2,
        "rank": 12,
        "winRate": 49.3192,
        "pickRate": 6.2180800000000005,
        "banRate": 16.8283
      },
      {
        "key": "naafiri",
        "name": "百裂冥犬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Naafiri.png",
        "tier": 2,
        "rank": 13,
        "winRate": 50.3945,
        "pickRate": 4.284339999999999,
        "banRate": 11.2819
      },
      {
        "key": "warwick",
        "name": "祖安怒兽",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Warwick.png",
        "tier": 2,
        "rank": 14,
        "winRate": 51.408,
        "pickRate": 2.83254,
        "banRate": 1.5771
      },
      {
        "key": "talon",
        "name": "刀锋之影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Talon.png",
        "tier": 2,
        "rank": 15,
        "winRate": 49.922,
        "pickRate": 5.12586,
        "banRate": 8.84843
      },
      {
        "key": "zyra",
        "name": "荆棘之兴",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Zyra.png",
        "tier": 2,
        "rank": 16,
        "winRate": 51.864900000000006,
        "pickRate": 2.09169,
        "banRate": 5.70601
      },
      {
        "key": "kayn",
        "name": "影流之镰",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Kayn.png",
        "tier": 2,
        "rank": 17,
        "winRate": 49.5031,
        "pickRate": 6.06108,
        "banRate": 4.976719999999999
      },
      {
        "key": "ekko",
        "name": "时间刺客",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Ekko.png",
        "tier": 2,
        "rank": 18,
        "winRate": 50.122699999999995,
        "pickRate": 4.25432,
        "banRate": 4.76593
      },
      {
        "key": "khazix",
        "name": "虚空掠夺者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Khazix.png",
        "tier": 2,
        "rank": 19,
        "winRate": 49.5597,
        "pickRate": 5.67868,
        "banRate": 3.40364
      },
      {
        "key": "zac",
        "name": "生化魔人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Zac.png",
        "tier": 2,
        "rank": 20,
        "winRate": 51.25880000000001,
        "pickRate": 2.4964500000000003,
        "banRate": 1.05725
      },
      {
        "key": "hecarim",
        "name": "战争之影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Hecarim.png",
        "tier": 2,
        "rank": 21,
        "winRate": 49.6002,
        "pickRate": 5.0668,
        "banRate": 9.26004
      },
      {
        "key": "masteryi",
        "name": "无极剑圣",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/MasterYi.png",
        "tier": 2,
        "rank": 22,
        "winRate": 49.6118,
        "pickRate": 4.84109,
        "banRate": 13.617199999999999
      },
      {
        "key": "reksai",
        "name": "虚空遁地兽",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/RekSai.png",
        "tier": 2,
        "rank": 23,
        "winRate": 52.2859,
        "pickRate": 1.4989000000000001,
        "banRate": 0.566561
      },
      {
        "key": "elise",
        "name": "蜘蛛女皇",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Elise.png",
        "tier": 2,
        "rank": 24,
        "winRate": 50.832699999999996,
        "pickRate": 2.92338,
        "banRate": 2.02625
      },
      {
        "key": "briar",
        "name": "狂厄蔷薇",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Briar.png",
        "tier": 2,
        "rank": 25,
        "winRate": 50.4117,
        "pickRate": 3.43021,
        "banRate": 7.3706
      },
      {
        "key": "kindred",
        "name": "永猎双子",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Kindred.png",
        "tier": 2,
        "rank": 26,
        "winRate": 50.755300000000005,
        "pickRate": 2.9152299999999998,
        "banRate": 2.06247
      },
      {
        "key": "shaco",
        "name": "恶魔小丑",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Shaco.png",
        "tier": 2,
        "rank": 27,
        "winRate": 49.7727,
        "pickRate": 4.04886,
        "banRate": 17.735400000000002
      },
      {
        "key": "vi",
        "name": "皮城执法官",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Vi.png",
        "tier": 2,
        "rank": 28,
        "winRate": 49.425999999999995,
        "pickRate": 5.21959,
        "banRate": 1.9348400000000001
      },
      {
        "key": "zaahen",
        "name": "不落魔锋",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Zaahen.png",
        "tier": 3,
        "rank": 29,
        "winRate": 51.8247,
        "pickRate": 1.4354,
        "banRate": 1.57296
      },
      {
        "key": "taliyah",
        "name": "岩雀",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Taliyah.png",
        "tier": 3,
        "rank": 30,
        "winRate": 50.3525,
        "pickRate": 2.70008,
        "banRate": 2.1185300000000002
      },
      {
        "key": "evelynn",
        "name": "痛苦之拥",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Evelynn.png",
        "tier": 3,
        "rank": 31,
        "winRate": 50.36580000000001,
        "pickRate": 2.72408,
        "banRate": 2.56842
      },
      {
        "key": "sejuani",
        "name": "北地之怒",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Sejuani.png",
        "tier": 3,
        "rank": 32,
        "winRate": 50.974,
        "pickRate": 2.03421,
        "banRate": 0.274528
      },
      {
        "key": "rammus",
        "name": "披甲龙龟",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Rammus.png",
        "tier": 3,
        "rank": 33,
        "winRate": 51.696299999999994,
        "pickRate": 1.40042,
        "banRate": 3.2210500000000004
      },
      {
        "key": "ivern",
        "name": "翠神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Ivern.png",
        "tier": 3,
        "rank": 34,
        "winRate": 51.844699999999996,
        "pickRate": 1.28071,
        "banRate": 0.42784700000000003
      },
      {
        "key": "xinzhao",
        "name": "德邦总管",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/XinZhao.png",
        "tier": 3,
        "rank": 35,
        "winRate": 50.1822,
        "pickRate": 2.6046300000000002,
        "banRate": 0.625419
      },
      {
        "key": "diana",
        "name": "皎月女神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Diana.png",
        "tier": 3,
        "rank": 36,
        "winRate": 49.667699999999996,
        "pickRate": 3.1404799999999997,
        "banRate": 3.5105200000000005
      },
      {
        "key": "fiddlesticks",
        "name": "远古恐惧",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Fiddlesticks.png",
        "tier": 3,
        "rank": 37,
        "winRate": 50.8799,
        "pickRate": 1.8346500000000001,
        "banRate": 1.14171
      },
      {
        "key": "nunu",
        "name": "雪原双子",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Nunu.png",
        "tier": 3,
        "rank": 38,
        "winRate": 50.627,
        "pickRate": 2.07624,
        "banRate": 0.567895
      },
      {
        "key": "nidalee",
        "name": "狂野女猎手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Nidalee.png",
        "tier": 3,
        "rank": 39,
        "winRate": 50.043899999999994,
        "pickRate": 2.54434,
        "banRate": 1.96566
      },
      {
        "key": "udyr",
        "name": "兽灵行者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Udyr.png",
        "tier": 3,
        "rank": 40,
        "winRate": 50.8665,
        "pickRate": 1.71569,
        "banRate": 0.969446
      },
      {
        "key": "amumu",
        "name": "殇之木乃伊",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Amumu.png",
        "tier": 3,
        "rank": 41,
        "winRate": 50.422999999999995,
        "pickRate": 1.87772,
        "banRate": 0.9021009999999999
      },
      {
        "key": "darius",
        "name": "诺克萨斯之手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Darius.png",
        "tier": 4,
        "rank": 42,
        "winRate": 51.4591,
        "pickRate": 0.9186730000000001,
        "banRate": 13.902700000000001
      },
      {
        "key": "aatrox",
        "name": "暗裔剑魔",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Aatrox.png",
        "tier": 4,
        "rank": 43,
        "winRate": 50.9812,
        "pickRate": 1.08121,
        "banRate": 6.82874
      },
      {
        "key": "gwen",
        "name": "灵罗娃娃",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Gwen.png",
        "tier": 4,
        "rank": 44,
        "winRate": 50.8899,
        "pickRate": 1.05842,
        "banRate": 3.8115900000000003
      },
      {
        "key": "qiyana",
        "name": "元素女皇",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Qiyana.png",
        "tier": 4,
        "rank": 45,
        "winRate": 47.568599999999996,
        "pickRate": 4.66032,
        "banRate": 10.0605
      },
      {
        "key": "skarner",
        "name": "上古领主",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Skarner.png",
        "tier": 4,
        "rank": 46,
        "winRate": 50.6533,
        "pickRate": 1.04016,
        "banRate": 0.25573
      },
      {
        "key": "rengar",
        "name": "傲之追猎者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Rengar.png",
        "tier": 4,
        "rank": 47,
        "winRate": 46.8427,
        "pickRate": 4.79705,
        "banRate": 8.91518
      },
      {
        "key": "drmundo",
        "name": "祖安狂人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/DrMundo.png",
        "tier": 4,
        "rank": 48,
        "winRate": 50.436499999999995,
        "pickRate": 0.860556,
        "banRate": 2.42947
      },
      {
        "key": "gragas",
        "name": "酒桶",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Gragas.png",
        "tier": 4,
        "rank": 49,
        "winRate": 50.4884,
        "pickRate": 0.8454170000000001,
        "banRate": 0.8231459999999999
      },
      {
        "key": "volibear",
        "name": "不灭狂雷",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Volibear.png",
        "tier": 4,
        "rank": 50,
        "winRate": 49.716,
        "pickRate": 1.05515,
        "banRate": 2.04838
      },
      {
        "key": "trundle",
        "name": "巨魔之王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Trundle.png",
        "tier": 4,
        "rank": 51,
        "winRate": 50.7259,
        "pickRate": 0.616157,
        "banRate": 0.45268
      },
      {
        "key": "quinn",
        "name": "德玛西亚之翼",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Quinn.png",
        "tier": 4,
        "rank": 52,
        "winRate": 49.774,
        "pickRate": 0.88808,
        "banRate": 0.959055
      },
      {
        "key": "zed",
        "name": "影流之主",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Zed.png",
        "tier": 4,
        "rank": 53,
        "winRate": 46.9045,
        "pickRate": 2.48137,
        "banRate": 25.012600000000003
      },
      {
        "key": "karthus",
        "name": "死亡颂唱者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Karthus.png",
        "tier": 5,
        "rank": 54,
        "winRate": 48.353,
        "pickRate": 1.4014199999999999,
        "banRate": 0.9910469999999999
      },
      {
        "key": "jax",
        "name": "武器大师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Jax.png",
        "tier": 5,
        "rank": 55,
        "winRate": 49.1455,
        "pickRate": 0.766713,
        "banRate": 10.0385
      },
      {
        "key": "fizz",
        "name": "潮汐海灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Fizz.png",
        "tier": 5,
        "rank": 56,
        "winRate": 49.477399999999996,
        "pickRate": 0.6611429999999999,
        "banRate": 6.91738
      },
      {
        "key": "jayce",
        "name": "未来守护者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Jayce.png",
        "tier": 5,
        "rank": 57,
        "winRate": 45.4466,
        "pickRate": 4.0252099999999995,
        "banRate": 8.595600000000001
      },
      {
        "key": "malphite",
        "name": "熔岩巨兽",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Malphite.png",
        "tier": 5,
        "rank": 58,
        "winRate": 48.0955,
        "pickRate": 0.764018,
        "banRate": 17.796300000000002
      },
      {
        "key": "pantheon",
        "name": "不屈之枪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Pantheon.png",
        "tier": 5,
        "rank": 59,
        "winRate": 47.916599999999995,
        "pickRate": 0.8415459999999999,
        "banRate": 3.0958300000000003
      },
      {
        "key": "teemo",
        "name": "迅捷斥候",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Teemo.png",
        "tier": 5,
        "rank": 60,
        "winRate": 48.3018,
        "pickRate": 0.545338,
        "banRate": 6.5928
      },
      {
        "key": "ambessa",
        "name": "铁血狼母",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Ambessa.png",
        "tier": 5,
        "rank": 61,
        "winRate": 47.6826,
        "pickRate": 0.7169960000000001,
        "banRate": 4.49834
      },
      {
        "key": "locke",
        "name": "灰烬驱魔人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Locke.png",
        "tier": 5,
        "rank": 62,
        "winRate": 45.8295,
        "pickRate": 0.722902,
        "banRate": 19.4815
      }
    ],
    "mid": [
      {
        "key": "ahri",
        "name": "九尾妖狐",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Ahri.png",
        "tier": 0,
        "rank": 1,
        "winRate": 51.30200000000001,
        "pickRate": 10.7407,
        "banRate": 4.41243
      },
      {
        "key": "fizz",
        "name": "潮汐海灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Fizz.png",
        "tier": 1,
        "rank": 2,
        "winRate": 51.682399999999994,
        "pickRate": 5.00221,
        "banRate": 7.16162
      },
      {
        "key": "ekko",
        "name": "时间刺客",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Ekko.png",
        "tier": 1,
        "rank": 3,
        "winRate": 51.4703,
        "pickRate": 5.0954,
        "banRate": 4.76783
      },
      {
        "key": "katarina",
        "name": "不祥之刃",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Katarina.png",
        "tier": 1,
        "rank": 4,
        "winRate": 50.844,
        "pickRate": 6.462179999999999,
        "banRate": 13.359099999999998
      },
      {
        "key": "twistedfate",
        "name": "卡牌大师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/TwistedFate.png",
        "tier": 1,
        "rank": 5,
        "winRate": 50.8256,
        "pickRate": 6.1061499999999995,
        "banRate": 2.86432
      },
      {
        "key": "yasuo",
        "name": "疾风剑豪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Yasuo.png",
        "tier": 1,
        "rank": 6,
        "winRate": 49.6725,
        "pickRate": 7.8089900000000005,
        "banRate": 26.8146
      },
      {
        "key": "annie",
        "name": "黑暗之女",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Annie.png",
        "tier": 1,
        "rank": 7,
        "winRate": 52.331300000000006,
        "pickRate": 2.98259,
        "banRate": 1.0697699999999999
      },
      {
        "key": "yone",
        "name": "封魔剑魂",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Yone.png",
        "tier": 1,
        "rank": 8,
        "winRate": 49.961299999999994,
        "pickRate": 7.188,
        "banRate": 13.0744
      },
      {
        "key": "vladimir",
        "name": "猩红收割者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Vladimir.png",
        "tier": 1,
        "rank": 9,
        "winRate": 51.2016,
        "pickRate": 4.19173,
        "banRate": 6.95871
      },
      {
        "key": "vex",
        "name": "愁云使者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Vex.png",
        "tier": 1,
        "rank": 10,
        "winRate": 52.049,
        "pickRate": 2.74327,
        "banRate": 3.95612
      },
      {
        "key": "lissandra",
        "name": "冰霜女巫",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Lissandra.png",
        "tier": 1,
        "rank": 11,
        "winRate": 50.688,
        "pickRate": 5.03137,
        "banRate": 4.50352
      },
      {
        "key": "xerath",
        "name": "远古巫灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Xerath.png",
        "tier": 2,
        "rank": 12,
        "winRate": 51.0448,
        "pickRate": 3.8696099999999998,
        "banRate": 7.069209999999999
      },
      {
        "key": "galio",
        "name": "正义巨像",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Galio.png",
        "tier": 2,
        "rank": 13,
        "winRate": 50.692800000000005,
        "pickRate": 4.60933,
        "banRate": 2.78639
      },
      {
        "key": "zed",
        "name": "影流之主",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Zed.png",
        "tier": 2,
        "rank": 14,
        "winRate": 49.0568,
        "pickRate": 7.64022,
        "banRate": 25.138199999999998
      },
      {
        "key": "viktor",
        "name": "奥术先驱",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Viktor.png",
        "tier": 2,
        "rank": 15,
        "winRate": 49.4668,
        "pickRate": 7.44363,
        "banRate": 7.83923
      },
      {
        "key": "hwei",
        "name": "异画师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Hwei.png",
        "tier": 2,
        "rank": 16,
        "winRate": 51.00900000000001,
        "pickRate": 3.76499,
        "banRate": 2.5191399999999997
      },
      {
        "key": "akali",
        "name": "离群之刺",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Akali.png",
        "tier": 2,
        "rank": 17,
        "winRate": 49.2998,
        "pickRate": 6.6490599999999995,
        "banRate": 19.9742
      },
      {
        "key": "lux",
        "name": "光辉女郎",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Lux.png",
        "tier": 2,
        "rank": 18,
        "winRate": 50.6235,
        "pickRate": 3.80246,
        "banRate": 3.86717
      },
      {
        "key": "diana",
        "name": "皎月女神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Diana.png",
        "tier": 2,
        "rank": 19,
        "winRate": 50.7253,
        "pickRate": 3.4594600000000004,
        "banRate": 3.50955
      },
      {
        "key": "leblanc",
        "name": "诡术妖姬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Leblanc.png",
        "tier": 2,
        "rank": 20,
        "winRate": 49.931599999999996,
        "pickRate": 4.44519,
        "banRate": 17.3688
      },
      {
        "key": "malzahar",
        "name": "虚空先知",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Malzahar.png",
        "tier": 3,
        "rank": 21,
        "winRate": 49.6179,
        "pickRate": 4.77325,
        "banRate": 8.647499999999999
      },
      {
        "key": "aurora",
        "name": "双界灵兔",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Aurora.png",
        "tier": 3,
        "rank": 22,
        "winRate": 50.8669,
        "pickRate": 2.63744,
        "banRate": 1.5009
      },
      {
        "key": "kassadin",
        "name": "虚空行者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Kassadin.png",
        "tier": 3,
        "rank": 23,
        "winRate": 50.269200000000005,
        "pickRate": 3.4223299999999997,
        "banRate": 3.16865
      },
      {
        "key": "locke",
        "name": "灰烬驱魔人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Locke.png",
        "tier": 3,
        "rank": 24,
        "winRate": 49.3147,
        "pickRate": 4.6578,
        "banRate": 20.1274
      },
      {
        "key": "akshan",
        "name": "影哨",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Akshan.png",
        "tier": 3,
        "rank": 25,
        "winRate": 50.1451,
        "pickRate": 3.4446900000000005,
        "banRate": 4.06374
      },
      {
        "key": "syndra",
        "name": "暗黑元首",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Syndra.png",
        "tier": 3,
        "rank": 26,
        "winRate": 48.65,
        "pickRate": 6.617869999999999,
        "banRate": 6.30376
      },
      {
        "key": "sylas",
        "name": "解脱者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Sylas.png",
        "tier": 3,
        "rank": 27,
        "winRate": 48.3388,
        "pickRate": 6.46152,
        "banRate": 16.8325
      },
      {
        "key": "zoe",
        "name": "暮光星灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Zoe.png",
        "tier": 3,
        "rank": 28,
        "winRate": 50.0757,
        "pickRate": 3.07347,
        "banRate": 4.0969999999999995
      },
      {
        "key": "gwen",
        "name": "灵罗娃娃",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Gwen.png",
        "tier": 3,
        "rank": 29,
        "winRate": 53.467,
        "pickRate": 0.589862,
        "banRate": 3.7039500000000003
      },
      {
        "key": "aurelionsol",
        "name": "铸星龙王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/AurelionSol.png",
        "tier": 3,
        "rank": 30,
        "winRate": 51.1552,
        "pickRate": 1.77401,
        "banRate": 0.619344
      },
      {
        "key": "veigar",
        "name": "邪恶小法师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Veigar.png",
        "tier": 3,
        "rank": 31,
        "winRate": 49.8756,
        "pickRate": 3.10997,
        "banRate": 0.9237510000000001
      },
      {
        "key": "anivia",
        "name": "冰晶凤凰",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Anivia.png",
        "tier": 4,
        "rank": 32,
        "winRate": 50.5393,
        "pickRate": 2.10262,
        "banRate": 2.31447
      },
      {
        "key": "velkoz",
        "name": "虚空之眼",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Velkoz.png",
        "tier": 4,
        "rank": 33,
        "winRate": 51.5683,
        "pickRate": 1.22565,
        "banRate": 2.62408
      },
      {
        "key": "talon",
        "name": "刀锋之影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Talon.png",
        "tier": 4,
        "rank": 34,
        "winRate": 50.3317,
        "pickRate": 1.7651900000000003,
        "banRate": 8.781039999999999
      },
      {
        "key": "taliyah",
        "name": "岩雀",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Taliyah.png",
        "tier": 4,
        "rank": 35,
        "winRate": 49.8409,
        "pickRate": 2.35174,
        "banRate": 2.11479
      },
      {
        "key": "ryze",
        "name": "符文法师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Ryze.png",
        "tier": 4,
        "rank": 36,
        "winRate": 49.3201,
        "pickRate": 2.7390999999999996,
        "banRate": 0.43356100000000003
      },
      {
        "key": "orianna",
        "name": "发条魔灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Orianna.png",
        "tier": 4,
        "rank": 37,
        "winRate": 48.1813,
        "pickRate": 4.39569,
        "banRate": 0.725266
      },
      {
        "key": "riven",
        "name": "放逐之刃",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Riven.png",
        "tier": 4,
        "rank": 38,
        "winRate": 51.9198,
        "pickRate": 0.714878,
        "banRate": 1.5992
      },
      {
        "key": "irelia",
        "name": "刀锋舞者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Irelia.png",
        "tier": 4,
        "rank": 39,
        "winRate": 48.5608,
        "pickRate": 2.67217,
        "banRate": 14.5003
      },
      {
        "key": "gragas",
        "name": "酒桶",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Gragas.png",
        "tier": 4,
        "rank": 40,
        "winRate": 52.1304,
        "pickRate": 0.530253,
        "banRate": 0.81872
      },
      {
        "key": "naafiri",
        "name": "百裂冥犬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Naafiri.png",
        "tier": 4,
        "rank": 41,
        "winRate": 50.785199999999996,
        "pickRate": 0.8875930000000001,
        "banRate": 11.1872
      },
      {
        "key": "pantheon",
        "name": "不屈之枪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Pantheon.png",
        "tier": 4,
        "rank": 42,
        "winRate": 50.699099999999994,
        "pickRate": 0.923295,
        "banRate": 3.10845
      },
      {
        "key": "mel",
        "name": "流光镜影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Mel.png",
        "tier": 4,
        "rank": 43,
        "winRate": 49.1462,
        "pickRate": 1.81149,
        "banRate": 4.40722
      },
      {
        "key": "qiyana",
        "name": "元素女皇",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Qiyana.png",
        "tier": 4,
        "rank": 44,
        "winRate": 48.754799999999996,
        "pickRate": 1.87055,
        "banRate": 10.0244
      },
      {
        "key": "swain",
        "name": "诺克萨斯统领",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Swain.png",
        "tier": 4,
        "rank": 45,
        "winRate": 51.047799999999995,
        "pickRate": 0.648757,
        "banRate": 2.13844
      },
      {
        "key": "kayle",
        "name": "正义天使",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Kayle.png",
        "tier": 4,
        "rank": 46,
        "winRate": 51.1522,
        "pickRate": 0.5664129999999999,
        "banRate": 1.7082300000000001
      },
      {
        "key": "malphite",
        "name": "熔岩巨兽",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Malphite.png",
        "tier": 4,
        "rank": 47,
        "winRate": 50.192800000000005,
        "pickRate": 0.7109650000000001,
        "banRate": 17.877000000000002
      },
      {
        "key": "azir",
        "name": "沙漠皇帝",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Azir.png",
        "tier": 5,
        "rank": 48,
        "winRate": 47.9587,
        "pickRate": 2.16103,
        "banRate": 0.396831
      },
      {
        "key": "kogmaw",
        "name": "深渊巨口",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/KogMaw.png",
        "tier": 5,
        "rank": 49,
        "winRate": 50.874399999999994,
        "pickRate": 0.507918,
        "banRate": 0.825977
      },
      {
        "key": "ziggs",
        "name": "爆破鬼才",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Ziggs.png",
        "tier": 5,
        "rank": 50,
        "winRate": 50.153099999999995,
        "pickRate": 0.662096,
        "banRate": 0.796908
      },
      {
        "key": "sion",
        "name": "亡灵战神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Sion.png",
        "tier": 5,
        "rank": 51,
        "winRate": 49.2872,
        "pickRate": 0.6852020000000001,
        "banRate": 6.22265
      },
      {
        "key": "cassiopeia",
        "name": "魔蛇之拥",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Cassiopeia.png",
        "tier": 5,
        "rank": 52,
        "winRate": 47.844500000000004,
        "pickRate": 1.2104300000000001,
        "banRate": 1.2739
      },
      {
        "key": "ezreal",
        "name": "探险家",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Ezreal.png",
        "tier": 5,
        "rank": 53,
        "winRate": 44.1944,
        "pickRate": 4.34314,
        "banRate": 11.8155
      },
      {
        "key": "brand",
        "name": "复仇焰魂",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Brand.png",
        "tier": 5,
        "rank": 54,
        "winRate": 48.993199999999995,
        "pickRate": 0.564556,
        "banRate": 2.22008
      }
    ],
    "adc": [
      {
        "key": "jhin",
        "name": "戏命师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Jhin.png",
        "tier": 1,
        "rank": 1,
        "winRate": 50.202000000000005,
        "pickRate": 19.913,
        "banRate": 4.758769999999999
      },
      {
        "key": "smolder",
        "name": "炽炎雏龙",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Smolder.png",
        "tier": 1,
        "rank": 2,
        "winRate": 51.3607,
        "pickRate": 7.409459999999999,
        "banRate": 2.71198
      },
      {
        "key": "jinx",
        "name": "暴走萝莉",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Jinx.png",
        "tier": 1,
        "rank": 3,
        "winRate": 50.878299999999996,
        "pickRate": 9.76099,
        "banRate": 2.81784
      },
      {
        "key": "twitch",
        "name": "瘟疫之源",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Twitch.png",
        "tier": 2,
        "rank": 4,
        "winRate": 51.183299999999996,
        "pickRate": 5.9285499999999995,
        "banRate": 8.71323
      },
      {
        "key": "zeri",
        "name": "祖安花火",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Zeri.png",
        "tier": 2,
        "rank": 5,
        "winRate": 51.2551,
        "pickRate": 5.93147,
        "banRate": 1.82467
      },
      {
        "key": "kogmaw",
        "name": "深渊巨口",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/KogMaw.png",
        "tier": 2,
        "rank": 6,
        "winRate": 52.528600000000004,
        "pickRate": 2.5598,
        "banRate": 0.8646199999999999
      },
      {
        "key": "velkoz",
        "name": "虚空之眼",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Velkoz.png",
        "tier": 2,
        "rank": 7,
        "winRate": 53.627100000000006,
        "pickRate": 1.06183,
        "banRate": 2.61985
      },
      {
        "key": "corki",
        "name": "英勇投弹手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Corki.png",
        "tier": 2,
        "rank": 8,
        "winRate": 50.3514,
        "pickRate": 7.960920000000001,
        "banRate": 4.006810000000001
      },
      {
        "key": "xayah",
        "name": "逆羽",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Xayah.png",
        "tier": 2,
        "rank": 9,
        "winRate": 50.6168,
        "pickRate": 6.30116,
        "banRate": 3.1432300000000004
      },
      {
        "key": "missfortune",
        "name": "赏金猎人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/MissFortune.png",
        "tier": 2,
        "rank": 10,
        "winRate": 50.4499,
        "pickRate": 6.54136,
        "banRate": 1.13537
      },
      {
        "key": "kaisa",
        "name": "虚空之女",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Kaisa.png",
        "tier": 2,
        "rank": 11,
        "winRate": 48.834300000000006,
        "pickRate": 16.392200000000003,
        "banRate": 3.88264
      },
      {
        "key": "yasuo",
        "name": "疾风剑豪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Yasuo.png",
        "tier": 2,
        "rank": 12,
        "winRate": 51.547,
        "pickRate": 2.18093,
        "banRate": 26.7121
      },
      {
        "key": "swain",
        "name": "诺克萨斯统领",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Swain.png",
        "tier": 2,
        "rank": 13,
        "winRate": 53.107499999999995,
        "pickRate": 1.08844,
        "banRate": 2.16311
      },
      {
        "key": "hwei",
        "name": "异画师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Hwei.png",
        "tier": 2,
        "rank": 14,
        "winRate": 53.0198,
        "pickRate": 1.13647,
        "banRate": 2.49059
      },
      {
        "key": "sivir",
        "name": "战争女神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Sivir.png",
        "tier": 2,
        "rank": 15,
        "winRate": 50.8234,
        "pickRate": 4.62569,
        "banRate": 1.93949
      },
      {
        "key": "yunara",
        "name": "不破之誓",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Yunara.png",
        "tier": 2,
        "rank": 16,
        "winRate": 49.5715,
        "pickRate": 9.73611,
        "banRate": 4.905
      },
      {
        "key": "vayne",
        "name": "暗夜猎手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Vayne.png",
        "tier": 3,
        "rank": 17,
        "winRate": 50.1034,
        "pickRate": 5.42833,
        "banRate": 4.47835
      },
      {
        "key": "tristana",
        "name": "麦林炮手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Tristana.png",
        "tier": 3,
        "rank": 18,
        "winRate": 49.9707,
        "pickRate": 5.03293,
        "banRate": 2.92687
      },
      {
        "key": "varus",
        "name": "惩戒之箭",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Varus.png",
        "tier": 3,
        "rank": 19,
        "winRate": 49.937,
        "pickRate": 5.13014,
        "banRate": 1.47195
      },
      {
        "key": "ashe",
        "name": "寒冰射手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Ashe.png",
        "tier": 3,
        "rank": 20,
        "winRate": 49.7735,
        "pickRate": 5.3605100000000006,
        "banRate": 1.4045
      },
      {
        "key": "karthus",
        "name": "死亡颂唱者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Karthus.png",
        "tier": 3,
        "rank": 21,
        "winRate": 53.02289999999999,
        "pickRate": 0.662805,
        "banRate": 0.9474130000000001
      },
      {
        "key": "aurelionsol",
        "name": "铸星龙王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/AurelionSol.png",
        "tier": 3,
        "rank": 22,
        "winRate": 52.8771,
        "pickRate": 0.718549,
        "banRate": 0.607668
      },
      {
        "key": "caitlyn",
        "name": "皮城女警",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Caitlyn.png",
        "tier": 3,
        "rank": 23,
        "winRate": 48.323100000000004,
        "pickRate": 11.1413,
        "banRate": 18.6019
      },
      {
        "key": "lucian",
        "name": "圣枪游侠",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Lucian.png",
        "tier": 3,
        "rank": 24,
        "winRate": 49.0946,
        "pickRate": 7.62365,
        "banRate": 1.9815900000000002
      },
      {
        "key": "mel",
        "name": "流光镜影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Mel.png",
        "tier": 3,
        "rank": 25,
        "winRate": 51.9199,
        "pickRate": 1.21999,
        "banRate": 4.3735
      },
      {
        "key": "aphelios",
        "name": "残月之肃",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Aphelios.png",
        "tier": 3,
        "rank": 26,
        "winRate": 49.6087,
        "pickRate": 5.4315,
        "banRate": 2.43758
      },
      {
        "key": "draven",
        "name": "荣耀行刑官",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Draven.png",
        "tier": 3,
        "rank": 27,
        "winRate": 49.8665,
        "pickRate": 4.03226,
        "banRate": 14.7945
      },
      {
        "key": "samira",
        "name": "沙漠玫瑰",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Samira.png",
        "tier": 3,
        "rank": 28,
        "winRate": 50.1219,
        "pickRate": 3.6381499999999996,
        "banRate": 5.1246100000000006
      },
      {
        "key": "viktor",
        "name": "奥术先驱",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Viktor.png",
        "tier": 3,
        "rank": 29,
        "winRate": 51.5725,
        "pickRate": 1.21381,
        "banRate": 7.7982
      },
      {
        "key": "veigar",
        "name": "邪恶小法师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Veigar.png",
        "tier": 3,
        "rank": 30,
        "winRate": 51.9628,
        "pickRate": 0.955836,
        "banRate": 0.902033
      },
      {
        "key": "ziggs",
        "name": "爆破鬼才",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Ziggs.png",
        "tier": 3,
        "rank": 31,
        "winRate": 50.668400000000005,
        "pickRate": 2.10101,
        "banRate": 0.8243510000000001
      },
      {
        "key": "ezreal",
        "name": "探险家",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Ezreal.png",
        "tier": 3,
        "rank": 32,
        "winRate": 47.0252,
        "pickRate": 16.0425,
        "banRate": 11.823599999999999
      },
      {
        "key": "katarina",
        "name": "不祥之刃",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Katarina.png",
        "tier": 3,
        "rank": 33,
        "winRate": 51.591699999999996,
        "pickRate": 0.977487,
        "banRate": 13.073100000000002
      },
      {
        "key": "lux",
        "name": "光辉女郎",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Lux.png",
        "tier": 3,
        "rank": 34,
        "winRate": 51.899499999999996,
        "pickRate": 0.781775,
        "banRate": 3.77617
      },
      {
        "key": "xerath",
        "name": "远古巫灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Xerath.png",
        "tier": 4,
        "rank": 35,
        "winRate": 51.8713,
        "pickRate": 0.673914,
        "banRate": 6.92128
      },
      {
        "key": "kalista",
        "name": "复仇之矛",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Kalista.png",
        "tier": 4,
        "rank": 36,
        "winRate": 49.3545,
        "pickRate": 3.5496100000000004,
        "banRate": 2.4119800000000002
      },
      {
        "key": "nilah",
        "name": "不羁之悦",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Nilah.png",
        "tier": 4,
        "rank": 37,
        "winRate": 50.719899999999996,
        "pickRate": 1.24796,
        "banRate": 1.77545
      },
      {
        "key": "taliyah",
        "name": "岩雀",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Taliyah.png",
        "tier": 4,
        "rank": 38,
        "winRate": 51.395500000000006,
        "pickRate": 0.574726,
        "banRate": 2.04584
      },
      {
        "key": "vladimir",
        "name": "猩红收割者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Vladimir.png",
        "tier": 4,
        "rank": 39,
        "winRate": 51.159,
        "pickRate": 0.504926,
        "banRate": 6.73575
      },
      {
        "key": "syndra",
        "name": "暗黑元首",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Syndra.png",
        "tier": 4,
        "rank": 40,
        "winRate": 50.4347,
        "pickRate": 0.739917,
        "banRate": 6.18856
      },
      {
        "key": "kennen",
        "name": "狂暴之心",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Kennen.png",
        "tier": 5,
        "rank": 41,
        "winRate": 48.624,
        "pickRate": 0.608592,
        "banRate": 1.78238
      }
    ],
    "support": [
      {
        "key": "thresh",
        "name": "魂锁典狱长",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Thresh.png",
        "tier": 1,
        "rank": 1,
        "winRate": 51.0258,
        "pickRate": 13.2122,
        "banRate": 10.9907
      },
      {
        "key": "nami",
        "name": "唤潮鲛姬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Nami.png",
        "tier": 1,
        "rank": 2,
        "winRate": 51.0217,
        "pickRate": 12.1267,
        "banRate": 1.53751
      },
      {
        "key": "blitzcrank",
        "name": "蒸汽机器人",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Blitzcrank.png",
        "tier": 1,
        "rank": 3,
        "winRate": 51.0614,
        "pickRate": 7.95689,
        "banRate": 17.407700000000002
      },
      {
        "key": "braum",
        "name": "弗雷尔卓德之心",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Braum.png",
        "tier": 1,
        "rank": 4,
        "winRate": 51.868,
        "pickRate": 4.985930000000001,
        "banRate": 6.25382
      },
      {
        "key": "alistar",
        "name": "牛头酋长",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Alistar.png",
        "tier": 1,
        "rank": 5,
        "winRate": 51.303399999999996,
        "pickRate": 6.87872,
        "banRate": 3.2042300000000004
      },
      {
        "key": "senna",
        "name": "涤魂圣枪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Senna.png",
        "tier": 1,
        "rank": 6,
        "winRate": 51.4443,
        "pickRate": 6.19955,
        "banRate": 1.43365
      },
      {
        "key": "leona",
        "name": "曙光女神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Leona.png",
        "tier": 1,
        "rank": 7,
        "winRate": 51.046400000000006,
        "pickRate": 7.375579999999999,
        "banRate": 9.67885
      },
      {
        "key": "lulu",
        "name": "仙灵女巫",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Lulu.png",
        "tier": 1,
        "rank": 8,
        "winRate": 49.8879,
        "pickRate": 12.0414,
        "banRate": 16.242
      },
      {
        "key": "janna",
        "name": "风暴之怒",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Janna.png",
        "tier": 2,
        "rank": 9,
        "winRate": 51.5591,
        "pickRate": 4.6210700000000005,
        "banRate": 1.07465
      },
      {
        "key": "rell",
        "name": "镕铁少女",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Rell.png",
        "tier": 2,
        "rank": 10,
        "winRate": 51.593500000000006,
        "pickRate": 3.8300199999999998,
        "banRate": 1.36486
      },
      {
        "key": "sona",
        "name": "琴瑟仙女",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Sona.png",
        "tier": 2,
        "rank": 11,
        "winRate": 51.5399,
        "pickRate": 3.73647,
        "banRate": 0.31756
      },
      {
        "key": "nautilus",
        "name": "深海泰坦",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Nautilus.png",
        "tier": 2,
        "rank": 12,
        "winRate": 49.3723,
        "pickRate": 10.588899999999999,
        "banRate": 17.1181
      },
      {
        "key": "milio",
        "name": "明烛",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Milio.png",
        "tier": 2,
        "rank": 13,
        "winRate": 50.538799999999995,
        "pickRate": 5.86388,
        "banRate": 3.98352
      },
      {
        "key": "zilean",
        "name": "时光守护者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Zilean.png",
        "tier": 2,
        "rank": 14,
        "winRate": 51.6745,
        "pickRate": 3.07441,
        "banRate": 1.96339
      },
      {
        "key": "soraka",
        "name": "众星之子",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Soraka.png",
        "tier": 2,
        "rank": 15,
        "winRate": 50.8084,
        "pickRate": 4.79969,
        "banRate": 2.25897
      },
      {
        "key": "seraphine",
        "name": "星籁歌姬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Seraphine.png",
        "tier": 2,
        "rank": 16,
        "winRate": 50.0961,
        "pickRate": 6.13946,
        "banRate": 3.9678999999999998
      },
      {
        "key": "rakan",
        "name": "幻翎",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Rakan.png",
        "tier": 2,
        "rank": 17,
        "winRate": 50.6551,
        "pickRate": 3.9800500000000003,
        "banRate": 0.40030400000000005
      },
      {
        "key": "taric",
        "name": "瓦洛兰之盾",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Taric.png",
        "tier": 2,
        "rank": 18,
        "winRate": 52.582300000000004,
        "pickRate": 1.24096,
        "banRate": 0.237549
      },
      {
        "key": "velkoz",
        "name": "虚空之眼",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Velkoz.png",
        "tier": 2,
        "rank": 19,
        "winRate": 50.7756,
        "pickRate": 3.3301900000000004,
        "banRate": 2.66055
      },
      {
        "key": "galio",
        "name": "正义巨像",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Galio.png",
        "tier": 2,
        "rank": 20,
        "winRate": 52.037800000000004,
        "pickRate": 1.55263,
        "banRate": 2.76455
      },
      {
        "key": "pyke",
        "name": "血港鬼影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Pyke.png",
        "tier": 3,
        "rank": 21,
        "winRate": 49.3275,
        "pickRate": 5.650659999999999,
        "banRate": 25.0956
      },
      {
        "key": "bard",
        "name": "星界游神",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Bard.png",
        "tier": 3,
        "rank": 22,
        "winRate": 49.8477,
        "pickRate": 4.6241699999999994,
        "banRate": 1.6761000000000001
      },
      {
        "key": "karma",
        "name": "天启者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Karma.png",
        "tier": 3,
        "rank": 23,
        "winRate": 48.7468,
        "pickRate": 7.79392,
        "banRate": 3.57616
      },
      {
        "key": "morgana",
        "name": "堕落天使",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Morgana.png",
        "tier": 3,
        "rank": 24,
        "winRate": 49.559,
        "pickRate": 3.8782799999999997,
        "banRate": 17.238899999999997
      },
      {
        "key": "poppy",
        "name": "圣锤之毅",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Poppy.png",
        "tier": 3,
        "rank": 25,
        "winRate": 50.9645,
        "pickRate": 1.77615,
        "banRate": 3.4002600000000003
      },
      {
        "key": "zyra",
        "name": "荆棘之兴",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Zyra.png",
        "tier": 3,
        "rank": 26,
        "winRate": 50.153000000000006,
        "pickRate": 2.6421300000000003,
        "banRate": 5.71083
      },
      {
        "key": "lux",
        "name": "光辉女郎",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Lux.png",
        "tier": 3,
        "rank": 27,
        "winRate": 48.729499999999994,
        "pickRate": 5.80785,
        "banRate": 3.87037
      },
      {
        "key": "maokai",
        "name": "扭曲树精",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Maokai.png",
        "tier": 3,
        "rank": 28,
        "winRate": 50.879200000000004,
        "pickRate": 1.7671599999999998,
        "banRate": 0.186028
      },
      {
        "key": "renata",
        "name": "炼金男爵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Renata.png",
        "tier": 3,
        "rank": 29,
        "winRate": 50.5284,
        "pickRate": 1.77174,
        "banRate": 0.406344
      },
      {
        "key": "neeko",
        "name": "万花通灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Neeko.png",
        "tier": 3,
        "rank": 30,
        "winRate": 50.143800000000006,
        "pickRate": 2.03523,
        "banRate": 0.928681
      },
      {
        "key": "yuumi",
        "name": "魔法猫咪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Yuumi.png",
        "tier": 3,
        "rank": 31,
        "winRate": 48.0357,
        "pickRate": 6.12859,
        "banRate": 9.00584
      },
      {
        "key": "amumu",
        "name": "殇之木乃伊",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Amumu.png",
        "tier": 3,
        "rank": 32,
        "winRate": 51.5598,
        "pickRate": 0.7675160000000001,
        "banRate": 0.875009
      },
      {
        "key": "elise",
        "name": "蜘蛛女皇",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Elise.png",
        "tier": 3,
        "rank": 33,
        "winRate": 51.2446,
        "pickRate": 0.824505,
        "banRate": 1.98501
      },
      {
        "key": "tahmkench",
        "name": "河流之王",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/TahmKench.png",
        "tier": 3,
        "rank": 34,
        "winRate": 49.3983,
        "pickRate": 2.07387,
        "banRate": 2.14855
      },
      {
        "key": "xerath",
        "name": "远古巫灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Xerath.png",
        "tier": 4,
        "rank": 35,
        "winRate": 48.3405,
        "pickRate": 2.76332,
        "banRate": 7.05865
      },
      {
        "key": "brand",
        "name": "复仇焰魂",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Brand.png",
        "tier": 4,
        "rank": 36,
        "winRate": 48.9394,
        "pickRate": 2.02929,
        "banRate": 2.28047
      },
      {
        "key": "swain",
        "name": "诺克萨斯统领",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Swain.png",
        "tier": 4,
        "rank": 37,
        "winRate": 48.132799999999996,
        "pickRate": 2.87046,
        "banRate": 2.20074
      },
      {
        "key": "pantheon",
        "name": "不屈之枪",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Pantheon.png",
        "tier": 4,
        "rank": 38,
        "winRate": 47.7359,
        "pickRate": 3.26535,
        "banRate": 3.17462
      },
      {
        "key": "hwei",
        "name": "异画师",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Hwei.png",
        "tier": 4,
        "rank": 39,
        "winRate": 50.5255,
        "pickRate": 0.634408,
        "banRate": 2.4564
      },
      {
        "key": "camille",
        "name": "青钢影",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Camille.png",
        "tier": 5,
        "rank": 40,
        "winRate": 47.9958,
        "pickRate": 1.36317,
        "banRate": 1.90572
      },
      {
        "key": "leblanc",
        "name": "诡术妖姬",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Leblanc.png",
        "tier": 5,
        "rank": 41,
        "winRate": 48.7985,
        "pickRate": 0.705687,
        "banRate": 16.947699999999998
      },
      {
        "key": "shaco",
        "name": "恶魔小丑",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Shaco.png",
        "tier": 5,
        "rank": 42,
        "winRate": 47.4938,
        "pickRate": 1.1253900000000001,
        "banRate": 17.5736
      },
      {
        "key": "sylas",
        "name": "解脱者",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Sylas.png",
        "tier": 5,
        "rank": 43,
        "winRate": 47.0314,
        "pickRate": 1.25374,
        "banRate": 16.5929
      },
      {
        "key": "shen",
        "name": "暮光之眼",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Shen.png",
        "tier": 5,
        "rank": 44,
        "winRate": 48.5486,
        "pickRate": 0.588174,
        "banRate": 0.58233
      },
      {
        "key": "zoe",
        "name": "暮光星灵",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Zoe.png",
        "tier": 5,
        "rank": 45,
        "winRate": 47.601,
        "pickRate": 0.9158710000000001,
        "banRate": 4.04305
      },
      {
        "key": "ashe",
        "name": "寒冰射手",
        "imageUrl": "https://opgg-static.akamaized.net/meta/images/lol/16.24.1/champion/Ashe.png",
        "tier": 5,
        "rank": 46,
        "winRate": 44.1474,
        "pickRate": 0.761255,
        "banRate": 1.3680599999999998
      }
    ]
  }
};
