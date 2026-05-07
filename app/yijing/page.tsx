"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import HexagramDisplay from "../components/HexagramDisplay";

type Method = "qianqian" | "meihua" | "number";

const methods = [
  { id: "qianqian" as Method, name: "金钱卦", desc: "三枚铜钱摇卦" },
  { id: "meihua" as Method, name: "梅花易数", desc: "以时间起卦" },
  { id: "number" as Method, name: "数字起卦", desc: "凭直觉报数" },
];

interface ProcessStep {
  step: number;
  title: string;
  content: string;
}

export default function YijingPage() {
  const [question, setQuestion] = useState("");
  const [method, setMethod] = useState<Method>("qianqian");
  const [numbers, setNumbers] = useState("");
  const [guaData, setGuaData] = useState<any>(null);
  const [aiInterpretation, setAiInterpretation] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [process, setProcess] = useState<ProcessStep[]>([]);
  const [showProcess, setShowProcess] = useState(false);
  const [showBaihua, setShowBaihua] = useState(false);
  const [baihuaText, setBaihuaText] = useState("");
  const [loadingBaihua, setLoadingBaihua] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;

    setLoading(true);
    setGuaData(null);
    setAiInterpretation("");
    setProcess([]);
    setShowProcess(false);
    setShowBaihua(false);
    setBaihuaText("");

    try {
      const body: any = { question, method };
      if (method === "number" && numbers) {
        body.numbers = numbers.split(",").map(n => parseInt(n.trim()));
      }

      const response = await fetch("/api/yijing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const result = await response.json();
      setGuaData(result);
      setProcess(result.process || []);
      setShowProcess(true);

      const aiResponse = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "yijing",
          data: { ...result, question },
        }),
      });

      const aiResult = await aiResponse.json();
      setAiInterpretation(aiResult.interpretation);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleBaihua = async () => {
    if (!showBaihua && !baihuaText && aiInterpretation) {
      setLoadingBaihua(true);
      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ type: "baihua", text: aiInterpretation }),
        });
        const result = await response.json();
        setBaihuaText(result.interpretation);
      } catch (error) {
        console.error("Error:", error);
      } finally {
        setLoadingBaihua(false);
      }
    }
    setShowBaihua(!showBaihua);
  };

  const handleReset = () => {
    setGuaData(null);
    setAiInterpretation("");
    setQuestion("");
    setNumbers("");
    setProcess([]);
    setShowProcess(false);
    setShowBaihua(false);
    setBaihuaText("");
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
          <h1 className="text-gold font-serif text-sm tracking-wider">易经问卦</h1>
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
          <h1>易经问卦</h1>
          <p>心诚则灵，卦象指引</p>
          <div className="divider-ornament w-48 mx-auto mt-4" />
        </motion.div>

        {/* 起卦方式选择 */}
        <motion.div
          className="max-w-md mx-auto mb-5"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="text-gold/60 text-xs mb-2 text-center font-serif">选择起卦方式</div>
          <div className="grid grid-cols-3 gap-2">
            {methods.map(m => (
              <button
                key={m.id}
                onClick={() => setMethod(m.id)}
                className={`py-2.5 px-2 border transition-all text-center ${
                  method === m.id
                    ? "border-gold bg-gold/8 text-gold"
                    : "border-ink-border text-gray-400 hover:border-gold/40 hover:text-gold/60"
                }`}
              >
                <div className="text-xs font-serif">{m.name}</div>
                <div className="text-[10px] text-gray-500 mt-0.5">{m.desc}</div>
              </button>
            ))}
          </div>
        </motion.div>

        {/* 问题输入 */}
        <motion.div
          className="max-w-md mx-auto mb-6"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
        <div className="border-classical p-5">
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="block text-gold/80 text-xs mb-1.5 font-serif">心中默念所问之事</label>
              <textarea
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="请输入您想问的事情..."
                className="w-full px-3 py-2.5 bg-ink border border-ink-border text-white text-sm focus:border-gold h-20 resize-none"
                required
              />
            </div>

            {method === "number" && (
              <div className="mb-3">
                <label className="block text-gold/80 text-xs mb-1.5 font-serif">
                  凭直觉报三个数字（逗号分隔）
                </label>
                <input
                  type="text"
                  value={numbers}
                  onChange={(e) => setNumbers(e.target.value)}
                  placeholder="如：3, 7, 12"
                  className="w-full px-3 py-2.5 bg-ink border border-ink-border text-white text-sm focus:border-gold"
                />
              </div>
            )}

            <motion.button
              type="submit"
              disabled={loading}
              className="w-full mt-4 px-6 py-3 btn-gold font-serif text-sm disabled:opacity-50"
              whileHover={{ scale: loading ? 1 : 1.01 }}
              whileTap={{ scale: loading ? 1 : 0.98 }}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                  起卦中...
                </span>
              ) : (
                "起卦占卜"
              )}
            </motion.button>
          </form>
        </div>
      </motion.div>

      {/* 占卜过程展示 */}
      <AnimatePresence>
        {showProcess && process.length > 0 && (
          <motion.div
            className="max-w-2xl mx-auto mb-6"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
          >
            <div className="border-classical p-4 sm:p-5">
              <h3 className="text-sm font-serif text-gold mb-3 text-center tracking-wider">起卦过程</h3>
              <div className="space-y-2.5">
                {process.map((step, index) => (
                  <motion.div
                    key={index}
                    className="flex gap-2.5"
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.2 }}
                  >
                    <div className="w-5 h-5 rounded-full bg-gold/15 flex items-center justify-center text-gold/80 text-[10px] flex-shrink-0 mt-0.5">
                      {step.step}
                    </div>
                    <div>
                      <div className="text-gold/80 text-xs font-serif">{step.title}</div>
                      <div className="text-gray-500 text-[11px]">{step.content}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 加载状态 */}
      {loading && !guaData && (
        <motion.div
          className="text-center py-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="inline-block w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
          <p className="text-gold/80 mt-3 font-serif text-sm">天机推演中...</p>
        </motion.div>
      )}

      {/* 卦象结果 */}
      {guaData && !loading && (
        <motion.div
          className="max-w-2xl mx-auto pb-8"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* 本卦 */}
          <div className="mb-5">
            <h3 className="text-sm font-serif text-gold mb-3 text-center tracking-wider">本卦</h3>
            <HexagramDisplay
              lines={guaData.lines}
              guaName={guaData.gua.name}
              guaDescription={guaData.gua.description}
              upperGua={guaData.upperGua}
              lowerGua={guaData.lowerGua}
              changingLines={guaData.changingLines}
            />
          </div>

          {/* 变卦 */}
          {guaData.bianGua && (
            <motion.div
              className="mb-5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <h3 className="text-sm font-serif text-gold mb-3 text-center tracking-wider">变卦</h3>
              <HexagramDisplay
                lines={guaData.lines.map((l: number, i: number) =>
                  guaData.changingLines[i] ? (l === 6 ? 7 : l === 9 ? 8 : l) : l
                )}
                guaName={guaData.bianGua.name}
                guaDescription={guaData.bianGua.description}
                upperGua={guaData.upperGua}
                lowerGua={guaData.lowerGua}
                compact
              />
            </motion.div>
          )}

          {/* AI解读 */}
          {aiInterpretation && (
            <motion.div
              className="border-classical p-4 sm:p-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-serif text-gold tracking-wider">天机解读</h3>
                <button
                  onClick={handleBaihua}
                  disabled={loadingBaihua}
                  className="px-2.5 py-1 text-[10px] sm:text-xs border border-gold/40 text-gold/80 hover:border-gold hover:text-gold hover:bg-gold/5 transition-all disabled:opacity-50"
                >
                  {loadingBaihua ? "翻译中..." : showBaihua ? "查看原文" : "白话解读"}
                </button>
              </div>
              <div className="text-gray-300 leading-relaxed whitespace-pre-wrap text-xs sm:text-sm">
                {showBaihua ? (baihuaText || "翻译中...") : aiInterpretation}
              </div>
            </motion.div>
          )}

          {/* 重新占卜 */}
          <motion.div
            className="text-center mt-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <button
              onClick={handleReset}
              className="btn-outline-gold px-6 py-2 font-serif text-sm"
            >
              重新占卜
            </button>
          </motion.div>
        </motion.div>
      )}
      </div>
    </div>
  );
}
