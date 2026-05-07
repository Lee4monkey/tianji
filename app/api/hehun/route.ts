import { NextResponse } from "next/server";
import { calculateHehun } from "@/lib/hehun";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { maleBazi, femaleBazi } = body;

    if (!maleBazi || !femaleBazi) {
      return NextResponse.json({ error: "缺少八字数据" }, { status: 400 });
    }

    const result = calculateHehun(maleBazi, femaleBazi);
    return NextResponse.json({ result });
  } catch (error) {
    console.error("Hehun API error:", error);
    return NextResponse.json({ error: "合婚计算出错" }, { status: 500 });
  }
}
