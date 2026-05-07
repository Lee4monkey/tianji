// 八字计算核心库

// 天干
const TIAN_GAN = ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"];

// 地支
const DI_ZHI = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"];

// 五行
const WU_XING = ["木", "火", "土", "金", "水"];

// 天干对应五行
const TIAN_GAN_WU_XING: Record<string, string> = {
  甲: "木", 乙: "木", 丙: "火", 丁: "火", 戊: "土",
  己: "土", 庚: "金", 辛: "金", 壬: "水", 癸: "水",
};

// 地支对应五行
const DI_ZHI_WU_XING: Record<string, string> = {
  子: "水", 丑: "土", 寅: "木", 卯: "木", 辰: "土", 巳: "火",
  午: "火", 未: "土", 申: "金", 酉: "金", 戌: "土", 亥: "水",
};

// 地支藏干
const DI_ZHI_CANG_GAN: Record<string, string[]> = {
  子: ["癸"], 丑: ["己", "癸", "辛"], 寅: ["甲", "丙", "戊"], 卯: ["乙"],
  辰: ["戊", "乙", "癸"], 巳: ["丙", "庚", "戊"], 午: ["丁", "己"], 未: ["己", "丁", "乙"],
  申: ["庚", "壬", "戊"], 酉: ["辛"], 戌: ["戊", "辛", "丁"], 亥: ["壬", "甲"],
};

// 十神
const SHI_SHEN: Record<string, string> = {
  比肩: "比肩", 劫财: "劫财", 食神: "食神", 伤官: "伤官",
  偏财: "偏财", 正财: "正财", 七杀: "七杀", 正官: "正官",
  偏印: "偏印", 正印: "正印",
};

// 计算年柱（立春为界）
function getYearPillar(year: number, month: number, day: number): string {
  // 简化处理：以立春为界（约2月4日）
  let adjustedYear = year;
  if (month === 1 || (month === 2 && day < 4)) {
    adjustedYear--;
  }

  const ganIndex = (adjustedYear - 4) % 10;
  const zhiIndex = (adjustedYear - 4) % 12;

  return TIAN_GAN[ganIndex] + DI_ZHI[zhiIndex];
}

// 计算月柱（节气为界）
function getMonthPillar(year: number, month: number, day: number): string {
  // 简化处理：以节气为界
  // 节气表（大约日期）
  const jieQi: Record<number, number> = {
    1: 6, 2: 4, 3: 6, 4: 5, 5: 6, 6: 6,
    7: 7, 8: 8, 9: 8, 10: 8, 11: 7, 12: 7,
  };

  let adjustedMonth = month;
  if (day < jieQi[month]) {
    adjustedMonth--;
    if (adjustedMonth === 0) adjustedMonth = 12;
  }

  // 年干支索引
  const yearGanIndex = (year - 4) % 10;

  // 月干支计算（五虎遁月法）
  const monthGanStart: Record<number, number> = {
    0: 2, 1: 4, 2: 6, 3: 8, 4: 0, 5: 2, 6: 4, 7: 6, 8: 8, 9: 0,
  };

  const monthGanIndex = (monthGanStart[yearGanIndex] + adjustedMonth - 1) % 10;
  const monthZhiIndex = (adjustedMonth + 1) % 12;

  return TIAN_GAN[monthGanIndex] + DI_ZHI[monthZhiIndex];
}

// 计算日柱
function getDayPillar(year: number, month: number, day: number): string {
  // 使用蔡勒公式变体计算日干支
  // 基准日期：1900年1月1日为甲戌日
  const baseDate = new Date(1900, 0, 1);
  const targetDate = new Date(year, month - 1, day);
  const diffDays = Math.floor((targetDate.getTime() - baseDate.getTime()) / (1000 * 60 * 60 * 24));

  // 1900年1月1日是甲戌日（天干甲=0，地支戌=10）
  const ganIndex = (diffDays + 0) % 10;
  const zhiIndex = (diffDays + 10) % 12;

  return TIAN_GAN[(ganIndex + 10) % 10] + DI_ZHI[(zhiIndex + 12) % 12];
}

// 计算时柱
function getHourPillar(dayGan: string, hour: number): string {
  // 地支时辰
  const hourZhiIndex = Math.floor((hour + 1) / 2) % 12;

  // 日干起时干（五鼠遁时法）
  const dayGanIndex = TIAN_GAN.indexOf(dayGan);
  const hourGanStart: Record<number, number> = {
    0: 0, 1: 2, 2: 4, 3: 6, 4: 8, 5: 0, 6: 2, 7: 4, 8: 6, 9: 8,
  };

  const hourGanIndex = (hourGanStart[dayGanIndex] + hourZhiIndex) % 10;

  return TIAN_GAN[hourGanIndex] + DI_ZHI[hourZhiIndex];
}

// 计算十神
function getShiShen(riGan: string, otherGan: string): string {
  const riGanWuXing = TIAN_GAN_WU_XING[riGan];
  const otherGanWuXing = TIAN_GAN_WU_XING[otherGan];

  const riGanIndex = WU_XING.indexOf(riGanWuXing);
  const otherGanIndex = WU_XING.indexOf(otherGanWuXing);

  // 同我者比劫
  if (riGanIndex === otherGanIndex) {
    return riGan === otherGan ? "比肩" : "劫财";
  }

  // 我生者食伤
  if ((riGanIndex + 1) % 5 === otherGanIndex) {
    return riGan === otherGan ? "食神" : "伤官";
  }

  // 我克者财
  if ((riGanIndex + 2) % 5 === otherGanIndex) {
    return riGan === otherGan ? "偏财" : "正财";
  }

  // 克我者官杀
  if ((riGanIndex + 3) % 5 === otherGanIndex) {
    return riGan === otherGan ? "七杀" : "正官";
  }

  // 生我者印
  if ((riGanIndex + 4) % 5 === otherGanIndex) {
    return riGan === otherGan ? "偏印" : "正印";
  }

  return "";
}

// 分析五行
function analyzeWuXing(bazi: string[]): Record<string, number> {
  const count: Record<string, number> = { 木: 0, 火: 0, 土: 0, 金: 0, 水: 0 };

  bazi.forEach((pillar) => {
    const gan = pillar[0];
    const zhi = pillar[1];

    if (TIAN_GAN_WU_XING[gan]) {
      count[TIAN_GAN_WU_XING[gan]]++;
    }
    if (DI_ZHI_WU_XING[zhi]) {
      count[DI_ZHI_WU_XING[zhi]]++;
    }
  });

  return count;
}

// 主计算函数
export function calculateBazi(
  year: number,
  month: number,
  day: number,
  hour: number
) {
  const yearPillar = getYearPillar(year, month, day);
  const monthPillar = getMonthPillar(year, month, day);
  const dayPillar = getDayPillar(year, month, day);
  const hourPillar = getHourPillar(dayPillar[0], hour);

  const bazi = [yearPillar, monthPillar, dayPillar, hourPillar];
  const riGan = dayPillar[0];

  // 计算十神
  const shiShen = bazi.map((pillar) => getShiShen(riGan, pillar[0]));

  // 分析五行
  const wuXing = analyzeWuXing(bazi);

  // 计算五行强弱
  const riGanWuXing = TIAN_GAN_WU_XING[riGan];
  const riGanWuXingCount = wuXing[riGanWuXing];
  const totalGanZhi = 8;
  const riGanStrength = riGanWuXingCount / totalGanZhi;

  let bodyStrength = "";
  if (riGanStrength >= 0.5) {
    bodyStrength = "身强";
  } else if (riGanStrength <= 0.25) {
    bodyStrength = "身弱";
  } else {
    bodyStrength = "中和";
  }

  // 推荐用神
  const yongShen: string[] = [];
  if (bodyStrength === "身强") {
    // 身强用克泄耗
    const riIndex = WU_XING.indexOf(riGanWuXing);
    yongShen.push(WU_XING[(riIndex + 2) % 5]); // 我克
    yongShen.push(WU_XING[(riIndex + 1) % 5]); // 我生
    yongShen.push(WU_XING[(riIndex + 3) % 5]); // 克我
  } else {
    // 身弱用生扶
    const riIndex = WU_XING.indexOf(riGanWuXing);
    yongShen.push(WU_XING[(riIndex + 4) % 5]); // 生我
    yongShen.push(riGanWuXing); // 同我
  }

  // 根据喜用神推荐佩戴饰物
  const accessories: Record<string, { items: string[]; colors: string[]; materials: string[] }> = {
    木: { items: ["翡翠", "绿幽灵", "木质手串", "檀木佛珠"], colors: ["绿色", "青色"], materials: ["木质", "棉麻"] },
    火: { items: ["红玛瑙", "紫水晶", "石榴石", "南红"], colors: ["红色", "紫色", "粉色"], materials: ["丝绸", "皮革"] },
    土: { items: ["黄水晶", "琥珀", "蜜蜡", "虎眼石"], colors: ["黄色", "棕色", "米色"], materials: ["玉石", "陶瓷"] },
    金: { items: ["白水晶", "银饰", "铂金", "珍珠"], colors: ["白色", "金色", "银色"], materials: ["金属", "水晶"] },
    水: { items: ["黑曜石", "蓝宝石", "海蓝宝", "青金石"], colors: ["黑色", "蓝色", "深灰"], materials: ["琉璃", "玻璃"] },
  };

  // 根据喜用神推荐发展方向
  const directions: Record<string, { regions: string[]; career: string[]; direction: string }> = {
    木: { regions: ["华东地区", "江浙沪", "福建", "广东东部"], direction: "东方", career: ["教育", "文化", "出版", "园艺", "中医"] },
    火: { regions: ["华南地区", "广东", "广西", "海南", "湖南"], direction: "南方", career: ["传媒", "互联网", "餐饮", "能源", "艺术"] },
    土: { regions: ["中原地区", "河南", "陕西", "山西", "四川"], direction: "中央/西南/东北", career: ["房地产", "建筑", "农业", "矿业", "金融"] },
    金: { regions: ["西北地区", "甘肃", "青海", "新疆", "西藏"], direction: "西方", career: ["法律", "金融", "机械", "珠宝", "军警"] },
    水: { regions: ["华北地区", "北京", "天津", "山东", "东北三省"], direction: "北方", career: ["物流", "贸易", "旅游", "渔业", "传媒"] },
  };

  // 汇总喜用神对应的建议
  const accessoryAdvice = yongShen.map((wx) => accessories[wx]).filter(Boolean);
  const directionAdvice = yongShen.map((wx) => directions[wx]).filter(Boolean);

  return {
    bazi,
    pillars: {
      year: yearPillar,
      month: monthPillar,
      day: dayPillar,
      hour: hourPillar,
    },
    shiShen,
    wuXing,
    riGan,
    bodyStrength,
    yongShen,
    accessoryAdvice,
    directionAdvice,
    details: {
      yearGan: yearPillar[0],
      yearZhi: yearPillar[1],
      monthGan: monthPillar[0],
      monthZhi: monthPillar[1],
      dayGan: dayPillar[0],
      dayZhi: dayPillar[1],
      hourGan: hourPillar[0],
      hourZhi: hourPillar[1],
    },
  };
}

export { TIAN_GAN, DI_ZHI, WU_XING, TIAN_GAN_WU_XING, DI_ZHI_WU_XING };
