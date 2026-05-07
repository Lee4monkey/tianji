// 风水分析核心库

// 八方方位
export const directions = [
  { name: "北", angle: 0, element: "水", trigram: "坎", nature: "水" },
  { name: "东北", angle: 45, element: "土", trigram: "艮", nature: "山" },
  { name: "东", angle: 90, element: "木", trigram: "震", nature: "雷" },
  { name: "东南", angle: 135, element: "木", trigram: "巽", nature: "风" },
  { name: "南", angle: 180, element: "火", trigram: "离", nature: "火" },
  { name: "西南", angle: 225, element: "土", trigram: "坤", nature: "地" },
  { name: "西", angle: 270, element: "金", trigram: "兑", nature: "泽" },
  { name: "西北", angle: 315, element: "金", trigram: "乾", nature: "天" },
];

// 九宫飞星
export const flyingStars = [
  { star: 1, name: "贪狼星", element: "水", nature: "吉", meaning: "官贵、文才" },
  { star: 2, name: "巨门星", element: "土", nature: "凶", meaning: "病符、阴煞" },
  { star: 3, name: "禄存星", element: "木", nature: "凶", meaning: "是非、官讼" },
  { star: 4, name: "文曲星", element: "木", nature: "吉", meaning: "文昌、桃花" },
  { star: 5, name: "廉贞星", element: "土", nature: "大凶", meaning: "五黄、灾祸" },
  { star: 6, name: "武曲星", element: "金", nature: "吉", meaning: "权贵、武职" },
  { star: 7, name: "破军星", element: "金", nature: "凶", meaning: "盗贼、口舌" },
  { star: 8, name: "左辅星", element: "土", nature: "大吉", meaning: "财帛、喜庆" },
  { star: 9, name: "右弼星", element: "火", nature: "吉", meaning: "喜庆、姻缘" },
];

// 五行相生
const sheng = { 木: "火", 火: "土", 土: "金", 金: "水", 水: "木" };

// 五行相克
const ke = { 木: "土", 土: "水", 水: "火", 火: "金", 金: "木" };

// 房屋朝向分析
export interface HouseInfo {
  facing: string;       // 朝向
  shape: string;        // 户型形状
  floor?: number;       // 楼层
  rooms?: string[];     // 房间位置
  issues?: string[];    // 已知问题
}

// 分析房屋朝向吉凶
export function analyzeDirection(facing: string) {
  const dir = directions.find(d => d.name === facing);
  if (!dir) return null;

  // 根据朝向确定坐向
  const oppositeIndex = (directions.indexOf(dir) + 4) % 8;
  const sitting = directions[oppositeIndex];

  return {
    facing: dir,
    sitting,
    facingElement: dir.element,
    sittingElement: sitting.element,
    relationship: getWuXingRelation(dir.element, sitting.element),
  };
}

// 获取五行关系
function getWuXingRelation(element1: string, element2: string): string {
  if (sheng[element1 as keyof typeof sheng] === element2) return `${element1}生${element2}，泄气`;
  if (sheng[element2 as keyof typeof sheng] === element1) return `${element2}生${element1}，得助`;
  if (ke[element1 as keyof typeof ke] === element2) return `${element1}克${element2}，耗财`;
  if (ke[element2 as keyof typeof ke] === element1) return `${element2}克${element1}，受制`;
  return `${element1}与${element2}比和`;
}

// 分析户型
export function analyzeShape(shape: string) {
  const shapes: Record<string, { rating: string; description: string; advice: string }> = {
    "方正": { rating: "上吉", description: "四平八稳，藏风聚气", advice: "无需特别化解" },
    "长方形": { rating: "中吉", description: "气场流通，较为平稳", advice: "注意长边方位的五行配置" },
    "L形": { rating: "中平", description: "缺角明显，气场不全", advice: "在缺角方位放置相应五行物品补足" },
    "三角形": { rating: "下凶", description: "尖角煞气，不利居住", advice: "尽量避免，或用屏风隔断化解" },
    "圆形": { rating: "中平", description: "气场流转，不易聚财", advice: "在中心位置放置镇宅物品" },
    "不规则": { rating: "中平", description: "气场紊乱，需加调理", advice: "用家具隔断规整空间" },
  };

  return shapes[shape] || shapes["不规则"];
}

// 分析楼层五行
export function analyzeFloor(floor: number) {
  const floorElements: Record<number, string> = {
    1: "水", 2: "火", 3: "木", 4: "金", 5: "土",
    6: "水", 7: "火", 8: "木", 9: "金", 0: "土",
  };

  const lastDigit = floor % 10;
  const element = floorElements[lastDigit];

  const floorMeanings: Record<string, { meaning: string; suitable: string }> = {
    "水": { meaning: "流动不息，财运亨通", suitable: "适合命理喜水之人" },
    "火": { meaning: "热情向上，事业兴旺", suitable: "适合命理喜火之人" },
    "木": { meaning: "生机勃勃，健康长寿", suitable: "适合命理喜木之人" },
    "金": { meaning: "坚毅果断，财运稳固", suitable: "适合命理喜金之人" },
    "土": { meaning: "厚重稳健，家宅平安", suitable: "适合命理喜土之人" },
  };

  return {
    floor,
    element,
    ...floorMeanings[element],
  };
}

// 房间方位分析
export function analyzeRoom(room: string, direction: string) {
  const roomTypes: Record<string, { ideal: string[]; avoid: string[]; element: string }> = {
    "客厅": { ideal: ["南", "东南", "东"], avoid: ["西北"], element: "火" },
    "卧室": { ideal: ["西南", "西北", "东北"], avoid: ["南"], element: "土" },
    "厨房": { ideal: ["东", "东南"], avoid: ["西北", "北"], element: "火" },
    "卫生间": { ideal: ["北", "东"], avoid: ["南", "西南"], element: "水" },
    "书房": { ideal: ["东南", "北", "东"], avoid: ["西南"], element: "木" },
    "大门": { ideal: ["南", "东南", "东"], avoid: ["北"], element: "木" },
  };

  const roomInfo = roomTypes[room];
  if (!roomInfo) return null;

  const isIdeal = roomInfo.ideal.includes(direction);
  const isAvoid = roomInfo.avoid.includes(direction);

  return {
    room,
    direction,
    isIdeal,
    isAvoid,
    advice: isIdeal ? "方位得当，无需调整" : isAvoid ? "方位不当，建议化解" : "方位平平，可适当调整",
  };
}

// 风水化解建议
export function getSolutions(issues: string[]) {
  const solutions: Record<string, { item: string; placement: string; reason: string }> = {
    "缺角": { item: "泰山石敢当", placement: "缺角方位", reason: "补足缺角，镇宅化煞" },
    "穿堂": { item: "屏风或玄关", placement: "大门与阳台之间", reason: "阻断穿堂风，聚气藏风" },
    "横梁": { item: "葫芦或五帝钱", placement: "横梁下方", reason: "化解横梁压顶之煞" },
    "尖角": { item: "圆形植物或鱼缸", placement: "尖角对冲处", reason: "以柔克刚，化解尖角煞" },
    "阴暗": { item: "长明灯或盐灯", placement: "阴暗角落", reason: "增加阳气，驱散阴气" },
    "门冲": { item: "珠帘或门帘", placement: "相对的门之间", reason: "阻隔门冲，缓和气场" },
  };

  return issues.map(issue => ({
    issue,
    solution: solutions[issue] || { item: "貔貅或麒麟", placement: "客厅显眼处", reason: "镇宅辟邪，招财纳福" },
  }));
}

// 综合风水分析
export function analyzeFengShui(houseInfo: HouseInfo) {
  const directionAnalysis = analyzeDirection(houseInfo.facing);
  const shapeAnalysis = analyzeShape(houseInfo.shape);
  const floorAnalysis = houseInfo.floor ? analyzeFloor(houseInfo.floor) : null;
  const roomAnalysis = houseInfo.rooms?.map(room => {
    const [roomName, direction] = room.split("-");
    return analyzeRoom(roomName, direction);
  }).filter(Boolean);
  const solutions = houseInfo.issues ? getSolutions(houseInfo.issues) : [];

  // 计算整体评分
  let score = 60;
  if (shapeAnalysis.rating === "上吉") score += 20;
  else if (shapeAnalysis.rating === "中吉") score += 10;
  else if (shapeAnalysis.rating === "下凶") score -= 20;

  if (directionAnalysis) {
    if (directionAnalysis.relationship.includes("得助")) score += 10;
    else if (directionAnalysis.relationship.includes("受制")) score -= 10;
  }

  const rating = score >= 80 ? "上吉" : score >= 60 ? "中吉" : score >= 40 ? "中平" : "下凶";

  return {
    directionAnalysis,
    shapeAnalysis,
    floorAnalysis,
    roomAnalysis,
    solutions,
    score,
    rating,
  };
}
