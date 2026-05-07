import { NextResponse } from "next/server";
import { calculateBazi } from "@/lib/bazi";

export async function POST(request: Request) {
  try {
    const { year, month, day, hour, gender } = await request.json();

    // 验证输入
    if (!year || !month || !day || hour === undefined) {
      return NextResponse.json(
        { error: "请提供完整的出生信息" },
        { status: 400 }
      );
    }

    // 计算八字
    const bazi = calculateBazi(year, month, day, hour);

    return NextResponse.json({ bazi });
  } catch (error) {
    console.error("Bazi calculation error:", error);
    return NextResponse.json(
      { error: "八字计算出错" },
      { status: 500 }
    );
  }
}
