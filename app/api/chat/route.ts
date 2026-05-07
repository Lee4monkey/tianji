import { NextResponse } from "next/server";
import { interpretBazi, interpretGua, interpretFengshui, interpretHehun, chatWithAI, translateToBaihua } from "@/lib/ai";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // 八字解读
    if (body.type === "bazi") {
      const interpretation = await interpretBazi(body.data);
      return NextResponse.json({ interpretation });
    }

    // 周易卦象解读
    if (body.type === "yijing") {
      const interpretation = await interpretGua(body.data);
      return NextResponse.json({ interpretation });
    }

    // 风水解读
    if (body.type === "fengshui") {
      const interpretation = await interpretFengshui(body.data);
      return NextResponse.json({ interpretation });
    }

    // 合婚解读
    if (body.type === "hehun") {
      const interpretation = await interpretHehun(body.data.maleBazi, body.data.femaleBazi, body.data.hehunResult);
      return NextResponse.json({ interpretation });
    }

    // AI对话
    if (body.type === "chat") {
      const interpretation = await chatWithAI(body.messages);
      return NextResponse.json({ interpretation });
    }

    // 白话文翻译
    if (body.type === "baihua") {
      const interpretation = await translateToBaihua(body.text);
      return NextResponse.json({ interpretation });
    }

    return NextResponse.json(
      { error: "无效的请求类型" },
      { status: 400 }
    );
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { error: "AI服务暂时不可用" },
      { status: 500 }
    );
  }
}
