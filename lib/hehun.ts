// 八字合婚核心计算库

import { TIAN_GAN, DI_ZHI, WU_XING, TIAN_GAN_WU_XING, DI_ZHI_WU_XING } from "./bazi";

// 天干五合（吉）
const TIAN_GAN_HE: Record<string, string> = {
  甲己: "中正之合", 乙庚: "仁义之合", 丙辛: "威制之合",
  丁壬: "淫慝之合", 戊癸: "无情之合",
};

// 地支六合（吉）
const DI_ZHI_LIU_HE: Record<string, string> = {
  子丑: "土合", 寅亥: "木合", 卯戌: "火合",
  辰酉: "金合", 巳申: "水合", 午未: "日月合",
};

// 地支六冲（凶）
const DI_ZHI_LIU_CHONG = ["子午", "丑未", "寅申", "卯酉", "辰戌", "巳亥"];

// 地支三合
const DI_ZHI_SAN_HE = [
  { group: ["申", "子", "辰"], element: "水" },
  { group: ["亥", "卯", "未"], element: "木" },
  { group: ["寅", "午", "戌"], element: "火" },
  { group: ["巳", "酉", "丑"], element: "金" },
];

// 地支相刑
const DI_ZHI_XING: Record<string, string> = {
  寅巳: "无恩之刑", 巳申: "恃势之刑", 申寅: "无恩之刑",
  丑戌: "恃势之刑", 戌未: "无恩之刑", 未丑: "恃势之刑",
  子卯: "无礼之刑", 午午: "自刑", 酉酉: "自刑", 辰辰: "自刑", 亥亥: "自刑",
};

// 地支相害
const DI_ZHI_HAI: Record<string, string> = {
  子未: "相害", 丑午: "相害", 寅巳: "相害",
  卯辰: "相害", 申亥: "相害", 酉戌: "相害",
};

// 纳音五行表（按六十甲子顺序）
const NAYIN_TABLE: Record<string, string> = {
  甲子: "海中金", 乙丑: "海中金", 丙寅: "炉中火", 丁卯: "炉中火",
  戊辰: "大林木", 己巳: "大林木", 庚午: "路旁土", 辛未: "路旁土",
  壬申: "剑锋金", 癸酉: "剑锋金", 甲戌: "山头火", 乙亥: "山头火",
  丙子: "涧下水", 丁丑: "涧下水", 戊寅: "城头土", 己卯: "城头土",
  庚辰: "白蜡金", 辛巳: "白蜡金", 壬午: "杨柳木", 癸未: "杨柳木",
  甲申: "泉中水", 乙酉: "泉中水", 丙戌: "屋上土", 丁亥: "屋上土",
  戊子: "霹雳火", 己丑: "霹雳火", 庚寅: "松柏木", 辛卯: "松柏木",
  壬辰: "长流水", 癸巳: "长流水", 甲午: "沙中金", 乙未: "沙中金",
  丙申: "山下火", 丁酉: "山下火", 戊戌: "平地木", 己亥: "平地木",
  庚子: "壁上土", 辛丑: "壁上土", 壬寅: "金箔金", 癸卯: "金箔金",
  甲辰: "覆灯火", 乙巳: "覆灯火", 丙午: "天河水", 丁未: "天河水",
  戊申: "大驿土", 己酉: "大驿土", 庚戌: "钗钏金", 辛亥: "钗钏金",
  壬子: "桑柘木", 癸丑: "桑柘木", 甲寅: "大溪水", 乙卯: "大溪水",
  丙辰: "沙中土", 丁巳: "沙中土", 戊午: "天上火", 己未: "天上火",
  庚申: "石榴木", 辛酉: "石榴木", 壬戌: "大海水", 癸亥: "大海水",
};

// 纳音五行提取
function getNayinWuXing(ganzhi: string): string {
  const nayin = NAYIN_TABLE[ganzhi] || "";
  if (nayin.includes("金")) return "金";
  if (nayin.includes("木")) return "木";
  if (nayin.includes("水")) return "水";
  if (nayin.includes("火")) return "火";
  if (nayin.includes("土")) return "土";
  return "";
}

// 五行相生
const SHENG: Record<string, string> = { 木: "火", 火: "土", 土: "金", 金: "水", 水: "木" };

// 判断两个地支是否构成六合
function isLiuHe(a: string, b: string): boolean {
  return !!(DI_ZHI_LIU_HE[a + b] || DI_ZHI_LIU_HE[b + a]);
}

// 判断两个地支是否构成六冲
function isLiuChong(a: string, b: string): boolean {
  return DI_ZHI_LIU_CHONG.includes(a + b) || DI_ZHI_LIU_CHONG.includes(b + a);
}

// 判断两个地支是否构成三合
function isSanHe(a: string, b: string): boolean {
  return DI_ZHI_SAN_HE.some(g => g.group.includes(a) && g.group.includes(b));
}

// 判断两个地支是否相刑
function isXing(a: string, b: string): boolean {
  return !!(DI_ZHI_XING[a + b] || DI_ZHI_XING[b + a]);
}

// 判断两个地支是否相害
function isHai(a: string, b: string): boolean {
  return !!(DI_ZHI_HAI[a + b] || DI_ZHI_HAI[b + a]);
}

// 分析天干关系
function analyzeTianGanRelation(maleGan: string, femaleGan: string): { score: number; description: string } {
  const pair1 = maleGan + femaleGan;
  const pair2 = femaleGan + maleGan;

  // 天干五合
  if (TIAN_GAN_HE[pair1]) {
    return { score: 25, description: `${maleGan}${femaleGan}合化，${TIAN_GAN_HE[pair1]}，天干相合，缘分深厚` };
  }
  if (TIAN_GAN_HE[pair2]) {
    return { score: 25, description: `${femaleGan}${maleGan}合化，${TIAN_GAN_HE[pair2]}，天干相合，缘分深厚` };
  }

  const maleWX = TIAN_GAN_WU_XING[maleGan];
  const femaleWX = TIAN_GAN_WU_XING[femaleGan];

  // 五行相生
  if (SHENG[maleWX] === femaleWX) {
    return { score: 20, description: `${maleGan}(${maleWX})生${femaleGan}(${femaleWX})，男方生女方，男方对女方有助力` };
  }
  if (SHENG[femaleWX] === maleWX) {
    return { score: 20, description: `${femaleGan}(${femaleWX})生${maleGan}(${maleWX})，女方生男方，女方对男方有助力` };
  }

  // 五行相同
  if (maleWX === femaleWX) {
    return { score: 15, description: `同属${maleWX}，志趣相投，但需注意互补不足` };
  }

  // 五行相克
  const keMap: Record<string, string> = { 木: "土", 土: "水", 水: "火", 火: "金", 金: "木" };
  if (keMap[maleWX] === femaleWX) {
    return { score: 8, description: `${maleGan}(${maleWX})克${femaleGan}(${femaleWX})，男方克制女方，需多包容` };
  }
  if (keMap[femaleWX] === maleWX) {
    return { score: 8, description: `${femaleGan}(${femaleWX})克${maleGan}(${maleWX})，女方克制男方，需多忍让` };
  }

  return { score: 12, description: `${maleGan}与${femaleGan}天干无特殊关系` };
}

// 分析地支关系
function analyzeDiZhiRelation(maleZhi: string, femaleZhi: string): { score: number; description: string } {
  if (isLiuHe(maleZhi, femaleZhi)) {
    return { score: 25, description: `${maleZhi}${femaleZhi}六合，地支相合，感情融洽，相处和谐` };
  }
  if (isSanHe(maleZhi, femaleZhi)) {
    return { score: 20, description: `${maleZhi}${femaleZhi}三合，志同道合，配合默契` };
  }
  if (isLiuChong(maleZhi, femaleZhi)) {
    return { score: 5, description: `${maleZhi}${femaleZhi}六冲，地支相冲，易有矛盾冲突，需互相理解包容` };
  }
  if (isXing(maleZhi, femaleZhi)) {
    return { score: 6, description: `${maleZhi}${femaleZhi}相刑，容易产生摩擦，需要彼此磨合` };
  }
  if (isHai(maleZhi, femaleZhi)) {
    return { score: 7, description: `${maleZhi}${femaleZhi}相害，暗中有阻碍，需坦诚相待` };
  }

  const maleWX = DI_ZHI_WU_XING[maleZhi];
  const femaleWX = DI_ZHI_WU_XING[femaleZhi];
  if (SHENG[maleWX] === femaleWX || SHENG[femaleWX] === maleWX) {
    return { score: 18, description: `${maleZhi}(${maleWX})与${femaleZhi}(${femaleWX})五行相生，地气相通` };
  }
  if (maleWX === femaleWX) {
    return { score: 15, description: `${maleZhi}与${femaleZhi}同属${maleWX}，气场相近` };
  }

  return { score: 12, description: `${maleZhi}与${femaleZhi}地支无特殊关系，平和相处` };
}

// 分析五行互补
function analyzeWuXingRelation(
  maleWuXing: Record<string, number>,
  femaleWuXing: Record<string, number>,
  maleYongShen: string[],
  femaleYongShen: string[]
): { score: number; description: string } {
  // 检查喜用神互补
  let complementCount = 0;
  for (const ys of maleYongShen) {
    if (femaleWuXing[ys] && femaleWuXing[ys] >= 2) complementCount++;
  }
  for (const ys of femaleYongShen) {
    if (maleWuXing[ys] && maleWuXing[ys] >= 2) complementCount++;
  }

  if (complementCount >= 3) {
    return { score: 25, description: "五行高度互补，双方喜用神恰好是对方旺神，珠联璧合" };
  }
  if (complementCount >= 2) {
    return { score: 20, description: "五行互补较好，双方能互相弥补不足" };
  }
  if (complementCount >= 1) {
    return { score: 15, description: "五行有一定互补性，相处尚可" };
  }

  // 检查五行是否严重失衡
  const allWuXing = { ...maleWuXing };
  for (const key of Object.keys(femaleWuXing)) {
    allWuXing[key] = (allWuXing[key] || 0) + femaleWuXing[key];
  }
  const maxVal = Math.max(...Object.values(allWuXing));
  const minVal = Math.min(...Object.values(allWuXing));

  if (maxVal - minVal >= 6) {
    return { score: 8, description: "五行严重偏颇，双方五行同缺同旺，需后天调理" };
  }

  return { score: 12, description: "五行互补一般，各自五行较为独立" };
}

// 分析年柱纳音
function analyzeNayinRelation(maleYearPillar: string, femaleYearPillar: string): { score: number; description: string } {
  const maleNayin = NAYIN_TABLE[maleYearPillar] || "";
  const femaleNayin = NAYIN_TABLE[femaleYearPillar] || "";
  const maleWX = getNayinWuXing(maleYearPillar);
  const femaleWX = getNayinWuXing(femaleYearPillar);

  if (!maleWX || !femaleWX) {
    return { score: 10, description: "纳音五行不明确" };
  }

  if (SHENG[maleWX] === femaleWX) {
    return { score: 20, description: `男方纳音${maleNayin}(${maleWX})，女方纳音${femaleNayin}(${femaleWX})，纳音相生，先天缘分佳` };
  }
  if (SHENG[femaleWX] === maleWX) {
    return { score: 20, description: `女方纳音${femaleNayin}(${femaleWX})，男方纳音${maleNayin}(${maleWX})，纳音相生，先天缘分佳` };
  }
  if (maleWX === femaleWX) {
    return { score: 15, description: `同为${maleNayin}，纳音比和，性格相近` };
  }

  const keMap: Record<string, string> = { 木: "土", 土: "水", 水: "火", 火: "金", 金: "木" };
  if (keMap[maleWX] === femaleWX || keMap[femaleWX] === maleWX) {
    return { score: 8, description: `纳音${maleWX}克${femaleWX}，先天有些相克，但后天可调和` };
  }

  return { score: 12, description: `男方纳音${maleNayin}，女方纳音${femaleNayin}` };
}

// 主计算函数
export function calculateHehun(maleBazi: any, femaleBazi: any) {
  const maleDayGan = maleBazi.riGan;
  const femaleDayGan = femaleBazi.riGan;
  const maleDayZhi = maleBazi.details.dayZhi;
  const femaleDayZhi = femaleBazi.details.dayZhi;

  const tianGanRelation = analyzeTianGanRelation(maleDayGan, femaleDayGan);
  const diZhiRelation = analyzeDiZhiRelation(maleDayZhi, femaleDayZhi);
  const wuXingRelation = analyzeWuXingRelation(
    maleBazi.wuXing, femaleBazi.wuXing,
    maleBazi.yongShen, femaleBazi.yongShen
  );
  const nayinRelation = analyzeNayinRelation(maleBazi.bazi[0], femaleBazi.bazi[0]);

  const score = Math.min(100, Math.max(0,
    tianGanRelation.score + diZhiRelation.score + wuXingRelation.score + nayinRelation.score
  ));

  let rating = "";
  if (score >= 85) rating = "天作之合";
  else if (score >= 70) rating = "良缘佳配";
  else if (score >= 55) rating = "中等姻缘";
  else if (score >= 40) rating = "需加磨合";
  else rating = "不太合适";

  const summary = `二人日干${maleDayGan}${femaleDayGan}${TIAN_GAN_HE[maleDayGan + femaleDayGan] || TIAN_GAN_HE[femaleDayGan + maleDayGan] ? "相合" : "不相合"}，日支${maleDayZhi}${femaleDayZhi}${isLiuHe(maleDayZhi, femaleDayZhi) ? "六合" : isLiuChong(maleDayZhi, femaleDayZhi) ? "相冲" : "无特殊关系"}。综合评定${score}分，属"${rating}"。`;

  return {
    score,
    rating,
    tianGanRelation,
    diZhiRelation,
    wuXingRelation,
    nayinRelation,
    summary,
  };
}
