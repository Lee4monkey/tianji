// 周易占卜核心库

// 八卦基本信息
export const BA_GUA = [
  { name: "乾", symbol: "☰", nature: "天", element: "金", direction: "西北" },
  { name: "坤", symbol: "☷", nature: "地", element: "土", direction: "西南" },
  { name: "震", symbol: "☳", nature: "雷", element: "木", direction: "东" },
  { name: "巽", symbol: "☴", nature: "风", element: "木", direction: "东南" },
  { name: "坎", symbol: "☵", nature: "水", element: "水", direction: "北" },
  { name: "离", symbol: "☲", nature: "火", element: "火", direction: "南" },
  { name: "艮", symbol: "☶", nature: "山", element: "土", direction: "东北" },
  { name: "兑", symbol: "☱", nature: "泽", element: "金", direction: "西" },
];

// 六十四卦
export const LIU_SHI_SI_GUA = [
  // 乾宫八卦
  { name: "乾为天", upper: 0, lower: 0, description: "元亨利贞", meaning: "刚健中正" },
  { name: "天风姤", upper: 0, lower: 4, description: "女壮，勿用取女", meaning: "不期而遇" },
  { name: "天山遁", upper: 0, lower: 6, description: "亨，小利贞", meaning: "退避隐遁" },
  { name: "天地否", upper: 0, lower: 1, description: "否之匪人，不利君子贞", meaning: "闭塞不通" },
  { name: "风地观", upper: 4, lower: 1, description: "盥而不荐，有孚颙若", meaning: "观察审视" },
  { name: "山地剥", upper: 6, lower: 1, description: "不利有攸往", meaning: "剥落衰退" },
  { name: "火地晋", upper: 5, lower: 1, description: "康侯用锡马蕃庶", meaning: "进取晋升" },
  { name: "火天大有", upper: 5, lower: 0, description: "元亨", meaning: "大有收获" },

  // 坤宫八卦
  { name: "坤为地", upper: 1, lower: 1, description: "元亨，利牝马之贞", meaning: "柔顺承载" },
  { name: "地雷复", upper: 1, lower: 2, description: "亨，出入无疾", meaning: "回复复兴" },
  { name: "地泽临", upper: 1, lower: 7, description: "元亨利贞", meaning: "临近监察" },
  { name: "地天泰", upper: 1, lower: 0, description: "小往大来", meaning: "通泰安宁" },
  { name: "雷天大壮", upper: 2, lower: 0, description: "利贞", meaning: "强盛壮大" },
  { name: "泽天夬", upper: 7, lower: 0, description: "扬于王庭", meaning: "决断突破" },
  { name: "水天需", upper: 3, lower: 0, description: "有孚，光亨", meaning: "等待需求" },
  { name: "水地比", upper: 3, lower: 1, description: "吉，原筮元永贞", meaning: "亲比辅佐" },

  // 震宫八卦
  { name: "震为雷", upper: 2, lower: 2, description: "亨，震来虩虩", meaning: "震动惊醒" },
  { name: "雷地豫", upper: 2, lower: 1, description: "利建侯行师", meaning: "愉悦安乐" },
  { name: "雷水解", upper: 2, lower: 3, description: "利西南", meaning: "解除困难" },
  { name: "雷风恒", upper: 2, lower: 4, description: "亨，无咎利贞", meaning: "恒久不变" },
  { name: "地风升", upper: 1, lower: 4, description: "元亨", meaning: "上升进步" },
  { name: "水风井", upper: 3, lower: 4, description: "改邑不改井", meaning: "滋养供给" },
  { name: "泽风大过", upper: 7, lower: 4, description: "栋桡", meaning: "过度非常" },
  { name: "泽雷随", upper: 7, lower: 2, description: "元亨利贞", meaning: "随从顺应" },

  // 巽宫八卦
  { name: "巽为风", upper: 4, lower: 4, description: "小亨，利有攸往", meaning: "顺从进入" },
  { name: "风天小畜", upper: 4, lower: 0, description: "亨", meaning: "小有积蓄" },
  { name: "风火家人", upper: 4, lower: 5, description: "利女贞", meaning: "家庭和睦" },
  { name: "风雷益", upper: 4, lower: 2, description: "利有攸往", meaning: "增益助益" },
  { name: "天雷无妄", upper: 0, lower: 2, description: "元亨利贞", meaning: "无妄真实" },
  { name: "火雷噬嗑", upper: 5, lower: 2, description: "亨，利用狱", meaning: "刑罚决断" },
  { name: "山雷颐", upper: 6, lower: 2, description: "贞吉", meaning: "颐养身心" },
  { name: "山风蛊", upper: 6, lower: 4, description: "元亨", meaning: "整治弊端" },

  // 坎宫八卦
  { name: "坎为水", upper: 3, lower: 3, description: "习坎，有孚", meaning: "险阻艰难" },
  { name: "水泽节", upper: 3, lower: 7, description: "亨，苦节不可贞", meaning: "节制有限" },
  { name: "水雷屯", upper: 3, lower: 2, description: "元亨利贞", meaning: "初生艰难" },
  { name: "水火既济", upper: 3, lower: 5, description: "亨小利贞", meaning: "成功完成" },
  { name: "泽火革", upper: 7, lower: 5, description: "己日乃孚", meaning: "变革更新" },
  { name: "雷火丰", upper: 2, lower: 5, description: "亨，王假之", meaning: "丰盛盈满" },
  { name: "地火明夷", upper: 1, lower: 5, description: "利艰贞", meaning: "光明受损" },
  { name: "地水师", upper: 1, lower: 3, description: "贞丈人吉", meaning: "军旅之事" },

  // 离宫八卦
  { name: "离为火", upper: 5, lower: 5, description: "利贞，亨", meaning: "光明依附" },
  { name: "火山旅", upper: 5, lower: 6, description: "小亨，旅贞吉", meaning: "旅行羁旅" },
  { name: "火风鼎", upper: 5, lower: 4, description: "元吉，亨", meaning: "鼎新革故" },
  { name: "火水未济", upper: 5, lower: 3, description: "亨，小狐汔济", meaning: "尚未完成" },
  { name: "山水蒙", upper: 6, lower: 3, description: "亨，匪我求童蒙", meaning: "启蒙教育" },
  { name: "风水涣", upper: 4, lower: 3, description: "亨，王假有庙", meaning: "涣散离散" },
  { name: "天水讼", upper: 0, lower: 3, description: "有孚窒惕", meaning: "争讼是非" },
  { name: "天火同人", upper: 0, lower: 5, description: "亨于野", meaning: "和同于人" },

  // 艮宫八卦
  { name: "艮为山", upper: 6, lower: 6, description: "艮其背，不获其身", meaning: "止住不动" },
  { name: "山火贲", upper: 6, lower: 5, description: "亨，小利有攸往", meaning: "文饰修饰" },
  { name: "山天大畜", upper: 6, lower: 0, description: "利贞", meaning: "大有积蓄" },
  { name: "山泽损", upper: 6, lower: 7, description: "有孚，元吉", meaning: "减损损失" },
  { name: "火泽睽", upper: 5, lower: 7, description: "小事吉", meaning: "乖违背离" },
  { name: "天泽履", upper: 0, lower: 7, description: "履虎尾，不咥人", meaning: "履行实践" },
  { name: "风泽中孚", upper: 4, lower: 7, description: "豚鱼吉", meaning: "诚信中心" },
  { name: "风山渐", upper: 4, lower: 6, description: "女归吉", meaning: "循序渐进" },

  // 兑宫八卦
  { name: "兑为泽", upper: 7, lower: 7, description: "亨，利贞", meaning: "喜悦和睦" },
  { name: "泽水困", upper: 7, lower: 3, description: "亨贞大人吉", meaning: "困顿穷困" },
  { name: "泽地萃", upper: 7, lower: 1, description: "亨，王假有庙", meaning: "聚集荟萃" },
  { name: "泽山咸", upper: 7, lower: 6, description: "亨利贞", meaning: "感应交感" },
  { name: "水山蹇", upper: 3, lower: 6, description: "利西南", meaning: "艰难险阻" },
  { name: "地山谦", upper: 1, lower: 6, description: "亨，君子有终", meaning: "谦虚谦逊" },
  { name: "雷山小过", upper: 2, lower: 6, description: "亨利贞", meaning: "小有过越" },
  { name: "雷泽归妹", upper: 2, lower: 7, description: "征凶，无攸利", meaning: "回归本源" },
];

// 金钱卦（三枚铜钱摇六次）
export function qianQianGua(): number[] {
  const lines: number[] = [];

  for (let i = 0; i < 6; i++) {
    // 模拟三枚铜钱
    const coins = [
      Math.random() > 0.5 ? 3 : 2,
      Math.random() > 0.5 ? 3 : 2,
      Math.random() > 0.5 ? 3 : 2,
    ];

    const sum = coins.reduce((a, b) => a + b, 0);

    // 6=老阴(变爻), 7=少阳, 8=少阴, 9=老阳(变爻)
    lines.push(sum);
  }

  return lines;
}

// 解析卦象
export function parseGua(lines: number[]) {
  // 上卦（前三爻）
  const upperLines = lines.slice(0, 3);
  // 下卦（后三爻）
  const lowerLines = lines.slice(3, 6);

  // 转换为二进制（阳=1, 阴=0）
  const upperBinary = upperLines.map((l) => (l % 2 === 1 ? 1 : 0));
  const lowerBinary = lowerLines.map((l) => (l % 2 === 1 ? 1 : 0));

  // 计算卦序
  const upperIndex = upperBinary[0] * 4 + upperBinary[1] * 2 + upperBinary[2];
  const lowerIndex = lowerBinary[0] * 4 + lowerBinary[1] * 2 + lowerBinary[2];

  // 查找本卦
  const gua = LIU_SHI_SI_GUA.find(
    (g) => g.upper === upperIndex && g.lower === lowerIndex
  );

  // 检查变爻
  const changingLines = lines.map((l) => l === 6 || l === 9);

  // 计算变卦
  let bianGua = null;
  if (changingLines.some((c) => c)) {
    const changedLines = lines.map((l, i) => {
      if (!changingLines[i]) return l;
      return l === 6 ? 7 : l === 9 ? 8 : l;
    });

    const changedUpper = changedLines.slice(0, 3).map((l) => (l % 2 === 1 ? 1 : 0));
    const changedLower = changedLines.slice(3, 6).map((l) => (l % 2 === 1 ? 1 : 0));

    const changedUpperIndex = changedUpper[0] * 4 + changedUpper[1] * 2 + changedUpper[2];
    const changedLowerIndex = changedLower[0] * 4 + changedLower[1] * 2 + changedLower[2];

    bianGua = LIU_SHI_SI_GUA.find(
      (g) => g.upper === changedUpperIndex && g.lower === changedLowerIndex
    );
  }

  return {
    gua,
    lines,
    changingLines,
    bianGua,
    upperGua: BA_GUA[upperIndex],
    lowerGua: BA_GUA[lowerIndex],
  };
}

// 梅花易数（时间起卦）
export function meiHuaGua(year: number, month: number, day: number, hour: number) {
  // 上卦：（年+月+日）% 8
  const upperIndex = (year + month + day) % 8;
  // 下卦：（年+月+日+时）% 8
  const lowerIndex = (year + month + day + hour) % 8;
  // 动爻：（年+月+日+时）% 6
  const dongYao = (year + month + day + hour) % 6;

  // 生成六爻
  const lines: number[] = [];
  for (let i = 0; i < 6; i++) {
    // 默认为7（少阳），动爻位置为9（老阳）
    lines.push(i === dongYao ? 9 : 7);
  }

  return {
    gua: LIU_SHI_SI_GUA.find(g => g.upper === upperIndex && g.lower === lowerIndex),
    upperGua: BA_GUA[upperIndex],
    lowerGua: BA_GUA[lowerIndex],
    dongYao,
    lines,
  };
}

// 数字起卦
export function numberGua(num1: number, num2: number, num3: number) {
  // 上卦：第一个数 % 8
  const upperIndex = num1 % 8;
  // 下卦：第二个数 % 8
  const lowerIndex = num2 % 8;
  // 动爻：（三个数之和）% 6
  const dongYao = (num1 + num2 + num3) % 6;

  // 生成六爻
  const lines: number[] = [];
  for (let i = 0; i < 6; i++) {
    lines.push(i === dongYao ? 9 : 7);
  }

  return {
    gua: LIU_SHI_SI_GUA.find(g => g.upper === upperIndex && g.lower === lowerIndex),
    upperGua: BA_GUA[upperIndex],
    lowerGua: BA_GUA[lowerIndex],
    dongYao,
    lines,
  };
}

// 生成卦象SVG
export function generateGuaSvg(lines: number[]): string {
  let svg = '<svg width="60" height="100" viewBox="0 0 60 100" xmlns="http://www.w3.org/2000/svg">';

  for (let i = 0; i < 6; i++) {
    const y = 85 - i * 15;
    const line = lines[i];

    if (line % 2 === 1) {
      // 阳爻（实线）
      svg += `<rect x="5" y="${y}" width="50" height="4" fill="#c9a96e"/>`;
    } else {
      // 阴爻（断线）
      svg += `<rect x="5" y="${y}" width="20" height="4" fill="#c9a96e"/>`;
      svg += `<rect x="35" y="${y}" width="20" height="4" fill="#c9a96e"/>`;
    }
  }

  svg += '</svg>';
  return svg;
}
