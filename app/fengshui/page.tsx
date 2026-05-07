"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import FengshuiForm from "../components/FengshuiForm";
import FengshuiResult from "../components/FengshuiResult";

export default function FengshuiPage() {
  const [result, setResult] = useState<any>(null);
  const [aiInterpretation, setAiInterpretation] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (data: any) => {
    setLoading(true);
    setResult(null);
    setAiInterpretation("");

    try {
      const response = await fetch("/api/fengshui", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const res = await response.json();
      setResult(res.result);

      if (res.result) {
        const aiResponse = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type: "fengshui",
            data: { ...res.result, houseInfo: data },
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
          <h1 className="text-gold font-serif text-sm tracking-wider">风水堪舆</h1>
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
          <div className="page-header-icon">☶</div>
          <h1>风水堪舆</h1>
          <p>藏风聚气，趋吉避凶</p>
          <div className="divider-ornament w-48 mx-auto mt-4" />
        </motion.div>

        {/* 表单 */}
        <FengshuiForm onSubmit={handleSubmit} loading={loading} />

        {/* 加载状态 */}
        {loading && !result && (
          <motion.div
            className="text-center mt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="inline-block w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
            <p className="text-gold/80 mt-3 font-serif text-sm">勘察风水中...</p>
          </motion.div>
        )}

        {/* 结果 */}
        {result && !loading && (
          <motion.div
            className="result-section"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <FengshuiResult result={result} aiInterpretation={aiInterpretation} />

            <motion.div
              className="text-center mt-8 pb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <button
                onClick={() => {
                  setResult(null);
                  setAiInterpretation("");
                }}
                className="btn-outline-gold px-6 py-2 font-serif text-sm"
              >
                重新勘察
              </button>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
