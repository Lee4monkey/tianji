"use client";

import { motion } from "framer-motion";
import { useState } from "react";

interface BaziResultProps {
  baziData: {
    bazi: string[];
    pillars: {
      year: string;
      month: string;
      day: string;
      hour: string;
    };
    shiShen: string[];
    wuXing: Record<string, number>;
    bodyStrength: string;
    yongShen: string[];
  };
  aiInterpretation?: string;
}

const wuXingConfig: Record<string, { color: string; bg: string }> = {
  木: { color: "#4CAF50", bg: "rgba(76, 175, 80, 0.12)" },
  火: { color: "#F44336", bg: "rgba(244, 67, 54, 0.12)" },
  土: { color: "#FF9800", bg: "rgba(255, 152, 0, 0.12)" },
  金: { color: "#FFD700", bg: "rgba(255, 215, 0, 0.12)" },
  水: { color: "#2196F3", bg: "rgba(33, 150, 243, 0.12)" },
};

const pillarLabels = ["年柱", "月柱", "日柱", "时柱"];
const pillarDesc = ["祖上根基", "父母宫位", "自身命格", "子女运势"];

export default function BaziResult({ baziData, aiInterpretation }: BaziResultProps) {
  const [showBaihua, setShowBaihua] = useState(false);
  const [baihuaText, setBaihuaText] = useState("");
  const [loadingBaihua, setLoadingBaihua] = useState(false);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  const maxWuXing = Math.max(...Object.values(baziData.wuXing));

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

  return (
    <motion.div
      className="w-full max-w-2xl mx-auto px-4"
      variants={container}
      initial="hidden"
      animate="show"
    >
      {/* 四柱八字卡片 */}
      <motion.div variants={item} className="mb-5">
        <h3 className="text-base font-serif text-gold mb-3 text-center tracking-wider">四柱八字</h3>
        <div className="grid grid-cols-4 gap-2 sm:gap-3">
          {baziData.bazi.map((pillar, index) => (
            <motion.div
              key={index}
              className="border-classical p-3 sm:p-4 text-center card-hover"
              whileHover={{ scale: 1.02 }}
            >
              <div className="text-gold/70 text-[10px] sm:text-xs mb-1.5">{pillarLabels[index]}</div>
              <div className="text-xl sm:text-2xl font-serif text-white mb-1 tracking-wider">
                {pillar}
              </div>
              <div className="text-gold-light text-[10px] sm:text-xs mb-0.5">{baziData.shiShen[index]}</div>
              <div className="text-gray-600 text-[9px] sm:text-[10px]">{pillarDesc[index]}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* 五行分布 */}
      <motion.div variants={item} className="mb-5">
        <h3 className="text-base font-serif text-gold mb-3 text-center tracking-wider">五行分布</h3>
        <div className="border-classical p-4 sm:p-5">
          <div className="grid grid-cols-5 gap-2 sm:gap-3">
            {Object.entries(baziData.wuXing).map(([element, count]) => {
              const config = wuXingConfig[element];
              const height = maxWuXing > 0 ? (count / maxWuXing) * 100 : 0;

              return (
                <div key={element} className="flex flex-col items-center">
                  <motion.div
                    className="text-white text-sm sm:text-base font-bold mb-1.5"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                  >
                    {count}
                  </motion.div>

                  <div className="w-full h-16 sm:h-20 flex items-end justify-center mb-1.5">
                    <motion.div
                      className="w-6 sm:w-8 rounded-t"
                      style={{ backgroundColor: config.color }}
                      initial={{ height: 0 }}
                      animate={{ height: `${height}%` }}
                      transition={{ duration: 0.6, delay: 0.3 + Object.keys(baziData.wuXing).indexOf(element) * 0.08 }}
                    />
                  </div>

                  <div
                    className="w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-xs sm:text-sm"
                    style={{ backgroundColor: config.bg, color: config.color }}
                  >
                    {element}
                  </div>
                </div>
              );
            })}
          </div>

          {/* 缺失五行提示 */}
          {Object.entries(baziData.wuXing).some(([_, count]) => count === 0) && (
            <div className="mt-4 pt-3 border-t border-ink-border">
              <div className="flex flex-wrap justify-center gap-2">
                {Object.entries(baziData.wuXing)
                  .filter(([_, count]) => count === 0)
                  .map(([element]) => (
                    <span
                      key={element}
                      className="text-[10px] sm:text-xs px-2 py-0.5 rounded"
                      style={{
                        backgroundColor: wuXingConfig[element].bg,
                        color: wuXingConfig[element].color,
                      }}
                    >
                      缺{element}
                    </span>
                  ))}
              </div>
            </div>
          )}
        </div>
      </motion.div>

      {/* 命格分析 */}
      <motion.div variants={item} className="mb-5">
        <h3 className="text-base font-serif text-gold mb-3 text-center tracking-wider">命格分析</h3>
        <div className="grid grid-cols-2 gap-2 sm:gap-3">
          <div className="border-classical p-3 sm:p-4 text-center">
            <div className="text-gray-500 text-[10px] sm:text-xs mb-1">日主强弱</div>
            <div className="text-white text-lg sm:text-xl font-serif">{baziData.bodyStrength}</div>
          </div>
          <div className="border-classical p-3 sm:p-4 text-center">
            <div className="text-gray-500 text-[10px] sm:text-xs mb-1">喜用神</div>
            <div className="text-white text-lg sm:text-xl font-serif">{baziData.yongShen.join(" ")}</div>
          </div>
        </div>
      </motion.div>

      {/* 开运饰物 */}
      {baziData.accessoryAdvice && baziData.accessoryAdvice.length > 0 && (
        <motion.div variants={item} className="mb-5">
          <h3 className="text-base font-serif text-gold mb-3 text-center tracking-wider">开运饰物</h3>
          <div className="space-y-2 sm:space-y-3">
            {baziData.accessoryAdvice.map((adv: any, idx: number) => (
              <div key={idx} className="border-classical p-3 sm:p-4">
                <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-2">
                  {adv.items.map((item: string) => (
                    <span key={item} className="px-2 py-0.5 text-[10px] sm:text-xs bg-gold/10 text-gold border border-gold/20">
                      {item}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap gap-3 sm:gap-4 text-[10px] sm:text-xs text-gray-400">
                  <span>颜色：<span className="text-gold/70">{adv.colors.join("、")}</span></span>
                  <span>材质：<span className="text-gold/70">{adv.materials.join("、")}</span></span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* 发展方向 */}
      {baziData.directionAdvice && baziData.directionAdvice.length > 0 && (
        <motion.div variants={item} className="mb-5">
          <h3 className="text-base font-serif text-gold mb-3 text-center tracking-wider">发展方向</h3>
          <div className="space-y-2 sm:space-y-3">
            {baziData.directionAdvice.map((adv: any, idx: number) => (
              <div key={idx} className="border-classical p-3 sm:p-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 mb-2">
                  <div>
                    <span className="text-gold/50 text-[10px] sm:text-xs">吉利方位：</span>
                    <span className="text-white text-xs sm:text-sm">{adv.direction}</span>
                  </div>
                  <div>
                    <span className="text-gold/50 text-[10px] sm:text-xs">适宜地区：</span>
                    <span className="text-white text-xs sm:text-sm">{adv.regions.join("、")}</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {adv.career.map((c: string) => (
                    <span key={c} className="px-2 py-0.5 text-[10px] sm:text-xs bg-gold/5 text-gold/70 border border-gold/10">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* AI解读 */}
      {aiInterpretation && (
        <motion.div variants={item}>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-base font-serif text-gold tracking-wider">天机解读</h3>
            <button
              onClick={handleBaihua}
              disabled={loadingBaihua}
              className="px-2.5 py-1 text-[10px] sm:text-xs border border-gold/40 text-gold/80 hover:border-gold hover:text-gold hover:bg-gold/5 transition-all disabled:opacity-50"
            >
              {loadingBaihua ? "翻译中..." : showBaihua ? "查看原文" : "白话解读"}
            </button>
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
