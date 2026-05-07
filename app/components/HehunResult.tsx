"use client";

import { motion } from "framer-motion";
import { useState } from "react";

interface HehunResultProps {
  maleBazi: any;
  femaleBazi: any;
  hehunResult: {
    score: number;
    rating: string;
    tianGanRelation: { score: number; description: string };
    diZhiRelation: { score: number; description: string };
    wuXingRelation: { score: number; description: string };
    nayinRelation: { score: number; description: string };
    summary: string;
  };
  aiInterpretation?: string;
  onBaihua?: () => void;
  baihuaText?: string;
  showBaihua?: boolean;
  onReset?: () => void;
}

const wuXingConfig: Record<string, { color: string; bg: string }> = {
  木: { color: "#4CAF50", bg: "rgba(76, 175, 80, 0.12)" },
  火: { color: "#F44336", bg: "rgba(244, 67, 54, 0.12)" },
  土: { color: "#FF9800", bg: "rgba(255, 152, 0, 0.12)" },
  金: { color: "#FFD700", bg: "rgba(255, 215, 0, 0.12)" },
  水: { color: "#2196F3", bg: "rgba(33, 150, 243, 0.12)" },
};

function ScoreCircle({ score, rating }: { score: number; rating: string }) {
  const circumference = 2 * Math.PI * 54;
  const offset = circumference - (score / 100) * circumference;

  let color = "#4CAF50";
  if (score < 40) color = "#F44336";
  else if (score < 55) color = "#FF9800";
  else if (score < 70) color = "#FFD700";

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-32 h-32 sm:w-36 sm:h-36">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="54" fill="none" stroke="rgba(201,169,110,0.1)" strokeWidth="8" />
          <motion.circle
            cx="60" cy="60" r="54" fill="none" stroke={color} strokeWidth="8"
            strokeLinecap="round" strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            className="text-3xl sm:text-4xl font-serif font-bold"
            style={{ color }}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            {score}
          </motion.span>
          <span className="text-gold/50 text-[10px] sm:text-xs mt-0.5">缘分值</span>
        </div>
      </div>
      <motion.div
        className="mt-3 px-4 py-1.5 border text-sm font-serif tracking-wider"
        style={{ borderColor: color, color }}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        {rating}
      </motion.div>
    </div>
  );
}

function AnalysisCard({ title, score, description, maxScore }: {
  title: string; score: number; description: string; maxScore: number;
}) {
  return (
    <motion.div
      className="border-classical p-3 sm:p-4 card-hover"
      whileHover={{ scale: 1.01 }}
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-gold text-xs sm:text-sm font-serif">{title}</span>
        <span className="text-gold-light text-xs">{score}/{maxScore}</span>
      </div>
      <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">{description}</p>
    </motion.div>
  );
}

export default function HehunResult({
  maleBazi, femaleBazi, hehunResult, aiInterpretation,
  onBaihua, baihuaText, showBaihua, onReset,
}: HehunResultProps) {
  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };
  const item = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <motion.div
      className="w-full max-w-2xl mx-auto px-4"
      variants={container} initial="hidden" animate="show"
    >
      {/* 双方八字对比 */}
      <motion.div variants={item} className="mb-5">
        <h3 className="text-base font-serif text-gold mb-3 text-center tracking-wider">双方八字</h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="border-classical p-3 sm:p-4">
            <div className="text-center mb-2">
              <span className="text-xl mr-1">♂</span>
              <span className="text-gold text-sm font-serif">男方</span>
            </div>
            <div className="grid grid-cols-4 gap-1 text-center">
              {maleBazi.bazi.map((p: string, i: number) => (
                <div key={i}>
                  <div className="text-gold/50 text-[9px]">{["年", "月", "日", "时"][i]}</div>
                  <div className="text-white text-sm sm:text-base font-serif">{p}</div>
                </div>
              ))}
            </div>
            <div className="text-center mt-2 text-gold/60 text-xs">
              日主 {maleBazi.riGan} · {maleBazi.bodyStrength}
            </div>
          </div>
          <div className="border-classical p-3 sm:p-4">
            <div className="text-center mb-2">
              <span className="text-xl mr-1">♀</span>
              <span className="text-gold text-sm font-serif">女方</span>
            </div>
            <div className="grid grid-cols-4 gap-1 text-center">
              {femaleBazi.bazi.map((p: string, i: number) => (
                <div key={i}>
                  <div className="text-gold/50 text-[9px]">{["年", "月", "日", "时"][i]}</div>
                  <div className="text-white text-sm sm:text-base font-serif">{p}</div>
                </div>
              ))}
            </div>
            <div className="text-center mt-2 text-gold/60 text-xs">
              日主 {femaleBazi.riGan} · {femaleBazi.bodyStrength}
            </div>
          </div>
        </div>
      </motion.div>

      {/* 缘分评分 */}
      <motion.div variants={item} className="mb-5">
        <h3 className="text-base font-serif text-gold mb-3 text-center tracking-wider">缘分评分</h3>
        <div className="border-classical p-5 sm:p-6 flex justify-center">
          <ScoreCircle score={hehunResult.score} rating={hehunResult.rating} />
        </div>
      </motion.div>

      {/* 详细分析 */}
      <motion.div variants={item} className="mb-5">
        <h3 className="text-base font-serif text-gold mb-3 text-center tracking-wider">详细分析</h3>
        <div className="space-y-2">
          <AnalysisCard title="天干关系" score={hehunResult.tianGanRelation.score} maxScore={25}
            description={hehunResult.tianGanRelation.description} />
          <AnalysisCard title="地支关系" score={hehunResult.diZhiRelation.score} maxScore={25}
            description={hehunResult.diZhiRelation.description} />
          <AnalysisCard title="五行互补" score={hehunResult.wuXingRelation.score} maxScore={25}
            description={hehunResult.wuXingRelation.description} />
          <AnalysisCard title="纳音关系" score={hehunResult.nayinRelation.score} maxScore={25}
            description={hehunResult.nayinRelation.description} />
        </div>
      </motion.div>

      {/* 综合评语 */}
      <motion.div variants={item} className="mb-5">
        <div className="border-classical p-4 sm:p-5">
          <p className="text-gold/80 text-xs sm:text-sm leading-relaxed text-center font-serif">
            {hehunResult.summary}
          </p>
        </div>
      </motion.div>

      {/* AI解读 */}
      {aiInterpretation && (
        <motion.div variants={item}>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-base font-serif text-gold tracking-wider">天机解读</h3>
            {onBaihua && (
              <button
                onClick={onBaihua}
                className="px-2.5 py-1 text-[10px] sm:text-xs border border-gold/40 text-gold/80 hover:border-gold hover:text-gold hover:bg-gold/5 transition-all"
              >
                {showBaihua ? "查看原文" : "白话解读"}
              </button>
            )}
          </div>
          <div className="border-classical p-4 sm:p-6">
            <div className="text-gray-300 leading-relaxed whitespace-pre-wrap text-xs sm:text-sm">
              {showBaihua ? (baihuaText || "翻译中...") : aiInterpretation}
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
