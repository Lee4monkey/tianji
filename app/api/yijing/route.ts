import { NextResponse } from "next/server";
import { qianQianGua, parseGua, meiHuaGua, numberGua } from "@/lib/yijing";

interface ProcessStep {
  step: number;
  title: string;
  content: string;
}

export async function POST(request: Request) {
  try {
    const { question, method = "qianqian", numbers } = await request.json();

    if (!question) {
      return NextResponse.json(
        { error: "请输入您的问题" },
        { status: 400 }
      );
    }

    const process: ProcessStep[] = [];
    let lines: number[];
    let guaData: any;

    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth() + 1;
    const day = now.getDate();
    const hour = now.getHours();

    if (method === "meihua") {
      // 梅花易数起卦
      process.push({
        step: 1,
        title: "梅花易数起卦",
        content: `以当前时间起卦：${year}年${month}月${day}日${hour}时`
      });

      const meihua = meiHuaGua(year, month, day, hour);
      lines = meihua.lines;

      process.push({
        step: 2,
        title: "上卦计算",
        content: `(${year} + ${month} + ${day}) ÷ 8 = ${meihua.upperGua.name}卦`
      });

      process.push({
        step: 3,
        title: "下卦计算",
        content: `(${year} + ${month} + ${day} + ${hour}) ÷ 8 = ${meihua.lowerGua.name}卦`
      });

      process.push({
        step: 4,
        title: "动爻",
        content: `(${year} + ${month} + ${day} + ${hour}) ÷ 6 = 第${meihua.dongYao + 1}爻动`
      });

      guaData = parseGua(lines);
    } else if (method === "number" && numbers && numbers.length >= 3) {
      // 数字起卦
      process.push({
        step: 1,
        title: "数字起卦",
        content: `用户报数：${numbers.join(", ")}`
      });

      const numResult = numberGua(numbers[0], numbers[1], numbers[2]);
      lines = numResult.lines;

      process.push({
        step: 2,
        title: "上卦",
        content: `${numbers[0]} ÷ 8 = ${numResult.upperGua.name}卦`
      });

      process.push({
        step: 3,
        title: "下卦",
        content: `${numbers[1]} ÷ 8 = ${numResult.lowerGua.name}卦`
      });

      process.push({
        step: 4,
        title: "动爻",
        content: `${numbers[0]} + ${numbers[1]} + ${numbers[2]} ÷ 6 = 第${numResult.dongYao + 1}爻动`
      });

      guaData = parseGua(lines);
    } else {
      // 金钱卦（默认）
      process.push({
        step: 1,
        title: "金钱卦起卦",
        content: "模拟三枚铜钱，摇六次成卦"
      });

      lines = qianQianGua();

      // 详细展示每一爻
      for (let i = 0; i < 6; i++) {
        const line = lines[i];
        const coins = line === 6 ? "三个背面（老阴）" :
                     line === 7 ? "一正两反（少阳）" :
                     line === 8 ? "两正一反（少阴）" :
                     "三个正面（老阳）";
        const yaoType = line === 6 ? "阴爻（变爻）" :
                       line === 7 ? "阳爻" :
                       line === 8 ? "阴爻" :
                       "阳爻（变爻）";

        process.push({
          step: i + 2,
          title: `第${i + 1}爻`,
          content: `${coins} → ${yaoType}`
        });
      }

      guaData = parseGua(lines);
    }

    // 添加卦象结果
    process.push({
      step: process.length + 1,
      title: "得卦",
      content: `本卦：${guaData.gua.name}${guaData.bianGua ? `，变卦：${guaData.bianGua.name}` : ""}`
    });

    return NextResponse.json({
      lines,
      gua: guaData.gua,
      changingLines: guaData.changingLines,
      bianGua: guaData.bianGua,
      upperGua: guaData.upperGua,
      lowerGua: guaData.lowerGua,
      process,
    });
  } catch (error) {
    console.error("Yijing calculation error:", error);
    return NextResponse.json(
      { error: "起卦出错" },
      { status: 500 }
    );
  }
}
