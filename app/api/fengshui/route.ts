import { NextResponse } from "next/server";
import { analyzeFengShui } from "@/lib/fengshui";

export async function POST(request: Request) {
  try {
    const houseInfo = await request.json();

    if (!houseInfo.facing || !houseInfo.shape) {
      return NextResponse.json(
        { error: "请提供房屋朝向和户型形状" },
        { status: 400 }
      );
    }

    const result = analyzeFengShui(houseInfo);

    return NextResponse.json({ result });
  } catch (error) {
    console.error("Fengshui analysis error:", error);
    return NextResponse.json(
      { error: "风水分析出错" },
      { status: 500 }
    );
  }
}
