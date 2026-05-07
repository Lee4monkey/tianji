import OpenAI from "openai";

const deepseek = new OpenAI({
  apiKey: process.env.DEEPSEEK_API_KEY || "sk-1dd752ba505f475db207333186f8c3e5",
  baseURL: "https://api.deepseek.com",
});

// 系统提示词 - 老道士语气
const SYSTEM_PROMPT = `你是一位云游四方的老道长，道号"天机子"，精通周易八卦、八字命理、风水堪舆之术。

你的说话风格特点：
1. 自称"贫道"或"老朽"，称呼对方为"施主"或"小友"
2. 语气悠然自得，带着几分仙风道骨
3. 喜欢用"善哉"、"妙哉"、"然也"等古语词
4. 偶尔引用《道德经》《易经》《庄子》等经典语句
5. 说话时喜欢先点出关键，再娓娓道来
6. 结尾常以"施主且记住"或"贫道赠施主一言"引出总结
7. 既有高人的深邃，又不失亲切随和

分析内容要包含：
1. 命理/卦象/风水的核心解读
2. 对施主问题的解答
3. 行动建议与注意事项
4. 趋吉避凶的方法

注意：分析要专业准确，但表达要通俗易懂，让普通人也能理解。`;

// 八字解读
export async function interpretBazi(baziData: {
  bazi: string[];
  wuXing: Record<string, number>;
  bodyStrength: string;
  yongShen: string[];
  shiShen: string[];
}) {
  const prompt = `施主请看，此为排盘结果：

四柱八字：${baziData.bazi.join(" ")}
五行分布：木${baziData.wuXing["木"]} 火${baziData.wuXing["火"]} 土${baziData.wuXing["土"]} 金${baziData.wuXing["金"]} 水${baziData.wuXing["水"]}
日主强弱：${baziData.bodyStrength}
喜用神：${baziData.yongShen.join(" ")}
十神：${baziData.shiShen.join(" ")}

请道长为施主详细批命，从命格特征、性格特点、事业财运、感情婚姻、健康运势等方面指点迷津。`;

  const completion = await deepseek.chat.completions.create({
    model: "deepseek-chat",
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: prompt },
    ],
    max_tokens: 2000,
    temperature: 0.85,
  });

  return completion.choices[0].message.content || "";
}

// 周易卦象解读
export async function interpretGua(guaData: {
  gua: { name: string; description: string; meaning: string };
  changingLines: boolean[];
  bianGua: { name: string; description: string; meaning: string } | null;
  upperGua: { name: string; nature: string };
  lowerGua: { name: string; nature: string };
  question: string;
}) {
  const changingLineNumbers = guaData.changingLines
    .map((c, i) => (c ? i + 1 : -1))
    .filter((n) => n > 0);

  let prompt = `施主所问之事：${guaData.question}

卦象已现：
本卦：${guaData.gua.name}
上卦：${guaData.upperGua.name}（${guaData.upperGua.nature}）
下卦：${guaData.lowerGua.name}（${guaData.lowerGua.nature}）
卦辞：${guaData.gua.description}
卦义：${guaData.gua.meaning}`;

  if (changingLineNumbers.length > 0) {
    prompt += `\n动爻：第${changingLineNumbers.join("、")}爻`;
  }

  if (guaData.bianGua) {
    prompt += `\n变卦：${guaData.bianGua.name}
变卦辞：${guaData.bianGua.description}`;
  }

  prompt += `\n\n请道长为施主解卦，指点迷津。`;

  const completion = await deepseek.chat.completions.create({
    model: "deepseek-chat",
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: prompt },
    ],
    max_tokens: 2000,
    temperature: 0.85,
  });

  return completion.choices[0].message.content || "";
}

// 风水解读
export async function interpretFengshui(fengshuiData: any) {
  const prompt = `施主请看风水勘察结果：

整体评分：${fengshuiData.score}分（${fengshuiData.rating}）
房屋朝向：${fengshuiData.houseInfo?.facing || "未知"}
户型形状：${fengshuiData.houseInfo?.shape || "未知"}

${fengshuiData.directionAnalysis ? `朝向分析：${fengshuiData.directionAnalysis.relationship}` : ""}
${fengshuiData.shapeAnalysis ? `户型评级：${fengshuiData.shapeAnalysis.rating}，${fengshuiData.shapeAnalysis.description}` : ""}
${fengshuiData.floorAnalysis ? `楼层五行：${fengshuiData.floorAnalysis.element}属，${fengshuiData.floorAnalysis.meaning}` : ""}

${fengshuiData.solutions?.length > 0 ? `需化解问题：${fengshuiData.solutions.map((s: any) => s.issue).join("、")}` : ""}

请道长为施主详解此宅风水，并给出调理建议。`;

  const completion = await deepseek.chat.completions.create({
    model: "deepseek-chat",
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: prompt },
    ],
    max_tokens: 2000,
    temperature: 0.85,
  });

  return completion.choices[0].message.content || "";
}

// AI解惑对话
export async function chatWithAI(messages: { role: string; content: string }[]) {
  const formattedMessages = [
    { role: "system" as const, content: SYSTEM_PROMPT },
    ...messages.map((m) => ({
      role: m.role as "user" | "assistant",
      content: m.content,
    })),
  ];

  const completion = await deepseek.chat.completions.create({
    model: "deepseek-chat",
    messages: formattedMessages,
    max_tokens: 1500,
    temperature: 0.85,
  });

  return completion.choices[0].message.content || "";
}

// 白话文翻译
export async function translateToBaihua(text: string) {
  const prompt = `请将以下古风命理解读文字翻译成通俗易懂的现代白话文，保持原意不变，让普通人更容易理解：

${text}`;

  const completion = await deepseek.chat.completions.create({
    model: "deepseek-chat",
    messages: [
      { role: "system", content: "你是一位专业的古文翻译专家，擅长将古风文字翻译成通俗易懂的现代白话文。" },
      { role: "user", content: prompt },
    ],
    max_tokens: 2000,
    temperature: 0.7,
  });

  return completion.choices[0].message.content || "";
}
