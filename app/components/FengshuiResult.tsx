"use client";

import { motion } from "framer-motion";
import { useState } from "react";

interface FengshuiResultProps {
  result: any;
  aiInterpretation?: string;
}

const ratingColors: Record<string, string> = {
  "上吉": "text-green-400",
  "中吉": "text-blue-400",
  "中平": "text-yellow-400",
  "下凶": "text-red-400",
};

const ratingBg: Record<string, string> = {
  "上吉": "bg-green-500/10 border-green-500/30",
  "中吉": "bg-blue-500/10 border-blue-500/30",
  "中平": "bg-yellow-500/10 border-yellow-500/30",
  "下凶": "bg-red-500/10 border-red-500/30",
};

export default function FengshuiResult({ result, aiInterpretation }: FengshuiResultProps) {
  const [showBaihua, setShowBaihua] = useState(false);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      className="w-full max-w-3xl mx-auto px-4"
      variants={container}
      initial="hidden"
      animate="show"
    >
      {/* 整体评分 */}
      <motion.div variants={item} className="mb-6 sm:mb-8">
        <div className={`border-classical p-6 sm:p-8 text-center ${ratingBg[result.rating]}`}>
          <div className="text-gray-400 text-sm mb-2">风水评分</div>
          <div className="text-5xl sm:text-6xl font-serif text-gold mb-2">{result.score}</div>
          <div className={`text-xl sm:text-2xl font-serif ${ratingColors[result.rating]}`}>
            {result.rating}
          </div>
        </div>
      </motion.div>

      {/* 朝向分析 */}
      {result.directionAnalysis && (
        <motion.div variants={item} className="mb-6 sm:mb-8">
          <h3 className="text-lg sm:text-xl font-serif text-gold mb-4 text-center">朝向分析</h3>
          <div className="border-classical p-5 sm:p-6">
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="text-center p-3 border border-ink-border">
                <div className="text-gray-400 text-xs mb-1">朝向</div>
                <div className="text-white text-xl font-serif">{result.directionAnalysis.facing.name}</div>
                <div className="text-gold text-sm">{result.directionAnalysis.facing.element}属</div>
              </div>
              <div className="text-center p-3 border border-ink-border">
                <div className="text-gray-400 text-xs mb-1">坐向</div>
                <div className="text-white text-xl font-serif">{result.directionAnalysis.sitting.name}</div>
                <div className="text-gold text-sm">{result.directionAnalysis.sitting.element}属</div>
              </div>
            </div>
            <div className="text-center p-3 border border-ink-border">
              <div className="text-gray-400 text-xs mb-1">五行关系</div>
              <div className="text-gold text-lg">{result.directionAnalysis.relationship}</div>
            </div>
          </div>
        </motion.div>
      )}

      {/* 户型分析 */}
      <motion.div variants={item} className="mb-6 sm:mb-8">
        <h3 className="text-lg sm:text-xl font-serif text-gold mb-4 text-center">户型分析</h3>
        <div className="border-classical p-5 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <span className="text-gray-400">户型评级</span>
            <span className={`text-lg font-serif ${ratingColors[result.shapeAnalysis.rating]}`}>
              {result.shapeAnalysis.rating}
            </span>
          </div>
          <div className="mb-3">
            <span className="text-gray-400 text-sm">描述：</span>
            <span className="text-white text-sm">{result.shapeAnalysis.description}</span>
          </div>
          <div>
            <span className="text-gray-400 text-sm">建议：</span>
            <span className="text-gold text-sm">{result.shapeAnalysis.advice}</span>
          </div>
        </div>
      </motion.div>

      {/* 楼层分析 */}
      {result.floorAnalysis && (
        <motion.div variants={item} className="mb-6 sm:mb-8">
          <h3 className="text-lg sm:text-xl font-serif text-gold mb-4 text-center">楼层分析</h3>
          <div className="border-classical p-5 sm:p-6">
            <div className="text-center mb-4">
              <span className="text-3xl font-serif text-white">{result.floorAnalysis.floor}F</span>
              <span className="text-gold ml-2">（{result.floorAnalysis.element}属）</span>
            </div>
            <div className="text-center text-gray-300 text-sm mb-2">{result.floorAnalysis.meaning}</div>
            <div className="text-center text-gold text-sm">{result.floorAnalysis.suitable}</div>
          </div>
        </motion.div>
      )}

      {/* 房间分析 */}
      {result.roomAnalysis && result.roomAnalysis.length > 0 && (
        <motion.div variants={item} className="mb-6 sm:mb-8">
          <h3 className="text-lg sm:text-xl font-serif text-gold mb-4 text-center">房间方位</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {result.roomAnalysis.map((room: any, index: number) => (
              <div key={index} className="border-classical p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-white font-serif">{room.room}</span>
                  <span className={`text-sm ${room.isIdeal ? "text-green-400" : room.isAvoid ? "text-red-400" : "text-yellow-400"}`}>
                    {room.isIdeal ? "吉" : room.isAvoid ? "凶" : "平"}
                  </span>
                </div>
                <div className="text-gray-400 text-xs mb-1">方位：{room.direction}</div>
                <div className="text-gold text-xs">{room.advice}</div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* 化解建议 */}
      {result.solutions && result.solutions.length > 0 && (
        <motion.div variants={item} className="mb-6 sm:mb-8">
          <h3 className="text-lg sm:text-xl font-serif text-gold mb-4 text-center">化解建议</h3>
          <div className="space-y-3">
            {result.solutions.map((s: any, index: number) => (
              <div key={index} className="border-classical p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-red-400 text-sm">⚠ {s.issue}</span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-xs">
                  <div>
                    <span className="text-gray-400">物品：</span>
                    <span className="text-white">{s.solution.item}</span>
                  </div>
                  <div>
                    <span className="text-gray-400">位置：</span>
                    <span className="text-white">{s.solution.placement}</span>
                  </div>
                  <div>
                    <span className="text-gray-400">作用：</span>
                    <span className="text-gold">{s.solution.reason}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* AI解读 */}
      {aiInterpretation && (
        <motion.div variants={item}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg sm:text-xl font-serif text-gold">天机解读</h3>
            <button
              onClick={() => setShowBaihua(!showBaihua)}
              className="px-3 py-1 text-xs border border-gold text-gold hover:bg-gold hover:text-black transition-all"
            >
              {showBaihua ? "查看原文" : "白话解读"}
            </button>
          </div>
          <div className="border-classical p-5 sm:p-8">
            <div className="text-gray-300 leading-relaxed whitespace-pre-wrap text-sm sm:text-base">
              {showBaihua ? "【白话解读】\n\n" + aiInterpretation.replace(/。/g, "。\n") : aiInterpretation}
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
