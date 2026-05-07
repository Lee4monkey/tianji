"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import HehunForm from "../components/HehunForm";
import HehunResult from "../components/HehunResult";

interface BirthData {
  year: number;
  month: number;
  day: number;
  hour: number;
}

export default function HehunPage() {
  const [loading, setLoading] = useState(false);
  const [maleBazi, setMaleBazi] = useState<any>(null);
  const [femaleBazi, setFemaleBazi] = useState<any>(null);
  const [hehunResult, setHehunResult] = useState<any>(null);
  const [aiInterpretation, setAiInterpretation] = useState("");
  const [baihuaText, setBaihuaText] = useState("");
  const [showBaihua, setShowBaihua] = useState(false);

  const handleSubmit = async (male: BirthData, female: BirthData) => {
    setLoading(true);
    try {
      const [maleRes, femaleRes] = await Promise.all([
        fetch("/api/bazi", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(male),
        }).then((r) => r.json()),
        fetch("/api/bazi", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(female),
        }).then((r) => r.json()),
      ]);

      setMaleBazi(maleRes.bazi);
      setFemaleBazi(femaleRes.bazi);

      // 调用合婚计算 - 通过API
      const hehunRes = await fetch("/api/hehun", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ maleBazi: maleRes.bazi, femaleBazi: femaleRes.bazi }),
      }).then((r) => r.json());

      setHehunResult(hehunRes.result);

      // 获取AI解读
      const aiRes = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "hehun",
          data: {
            maleBazi: maleRes.bazi,
            femaleBazi: femaleRes.bazi,
            hehunResult: hehunRes.result,
          },
        }),
      }).then((r) => r.json());

      setAiInterpretation(aiRes.interpretation || "");
    } catch (err) {
      console.error("合婚计算错误:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleBaihua = async () => {
    if (showBaihua) {
      setShowBaihua(false);
      return;
    }
    if (!baihuaText && aiInterpretation) {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "baihua", text: aiInterpretation }),
      }).then((r) => r.json());
      setBaihuaText(res.interpretation || "");
    }
    setShowBaihua(true);
  };

  const handleReset = () => {
    setMaleBazi(null);
    setFemaleBazi(null);
    setHehunResult(null);
    setAiInterpretation("");
    setBaihuaText("");
    setShowBaihua(false);
  };

  return (
    <div className="min-h-dvh bg-black text-foreground">
      <nav className="nav-bar">
        <div className="nav-bar-inner">
          <Link href="/" className="text-gold/70 hover:text-gold transition-colors font-serif text-sm">
            ← 返回
          </Link>
          <h1 className="text-gold font-serif text-sm tracking-wider">八字合婚</h1>
          <div className="w-10" />
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="page-header"
        >
          <div className="page-header-icon">☯</div>
          <h1>八字合婚</h1>
          <p>姻缘配对，天定良缘</p>
          <div className="divider-ornament w-48 mx-auto mt-4" />
        </motion.div>

        {!hehunResult ? (
          <HehunForm onSubmit={handleSubmit} loading={loading} />
        ) : maleBazi && femaleBazi ? (
          <HehunResult
            maleBazi={maleBazi}
            femaleBazi={femaleBazi}
            hehunResult={hehunResult}
            aiInterpretation={aiInterpretation}
            onBaihua={handleBaihua}
            baihuaText={baihuaText}
            showBaihua={showBaihua}
            onReset={handleReset}
          />
        ) : null}
      </div>
    </div>
  );
}
