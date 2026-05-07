"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import BaziForm from "../components/BaziForm";
import BaziResult from "../components/BaziResult";

export default function BaziPage() {
  const [baziData, setBaziData] = useState<any>(null);
  const [aiInterpretation, setAiInterpretation] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (data: {
    year: number;
    month: number;
    day: number;
    hour: number;
    gender: "male" | "female";
  }) => {
    setLoading(true);
    setBaziData(null);
    setAiInterpretation("");

    try {
      const response = await fetch("/api/bazi", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();
      setBaziData(result.bazi);

      if (result.bazi) {
        const aiResponse = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type: "bazi",
            data: { ...result.bazi, gender: data.gender },
          }),
        });

        const aiResult = await aiResponse.json();
        setAiInterpretation(aiResult.interpretation);
      }
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-dvh bg-black">
      {/* 导航栏 */}
      <nav className="nav-bar">
        <div className="nav-bar-inner">
          <Link
            href="/"
            className="text-gold/70 hover:text-gold transition-colors font-serif text-sm"
          >
            ← 返回
          </Link>
          <h1 className="text-gold font-serif text-sm tracking-wider">八字排盘</h1>
          <div className="w-10" />
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-4">
        {/* 页面标题 */}
        <motion.div
          className="page-header"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="page-header-icon">☰</div>
          <h1>八字排盘</h1>
          <p>输入生辰，解读命运密码</p>
          <div className="divider-ornament w-48 mx-auto mt-4" />
        </motion.div>

        {/* 表单 */}
        <BaziForm onSubmit={handleSubmit} loading={loading} />

        {/* 加载状态 */}
        {loading && !baziData && (
          <motion.div
            className="text-center mt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="inline-block w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
            <p className="text-gold/80 mt-3 font-serif text-sm">天机推演中...</p>
          </motion.div>
        )}

        {/* 结果 */}
        {baziData && !loading && (
          <motion.div
            className="result-section"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <BaziResult
              baziData={baziData}
              aiInterpretation={aiInterpretation}
            />

            <motion.div
              className="text-center mt-8 pb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <button
                onClick={() => {
                  setBaziData(null);
                  setAiInterpretation("");
                }}
                className="btn-outline-gold px-6 py-2 font-serif text-sm"
              >
                重新排盘
              </button>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
