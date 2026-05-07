"use client";

import { motion } from "framer-motion";

interface HexagramDisplayProps {
  lines: number[];
  guaName: string;
  guaDescription: string;
  upperGua: { name: string; nature: string };
  lowerGua: { name: string; nature: string };
  changingLines?: boolean[];
  compact?: boolean;
}

export default function HexagramDisplay({
  lines,
  guaName,
  guaDescription,
  upperGua,
  lowerGua,
  changingLines = [],
  compact = false,
}: HexagramDisplayProps) {
  const lineSize = compact ? "h-2 w-16 sm:w-20" : "h-3 w-24 sm:w-28";
  const lineGap = compact ? "gap-3 sm:gap-4" : "gap-3 sm:gap-5";

  return (
    <motion.div
      className={`text-center ${compact ? "p-4 sm:p-6" : "p-6 sm:p-8"} border-classical`}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* 卦名 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <h3 className={`${compact ? "text-xl sm:text-2xl" : "text-2xl sm:text-3xl"} font-serif text-gold mb-1 sm:mb-2`}>
          {guaName}
        </h3>
        <p className="text-gold-light text-xs sm:text-sm mb-4 sm:mb-6">{guaDescription}</p>
      </motion.div>

      {/* 卦象 */}
      <motion.div
        className={`inline-flex flex-col ${lineGap} mb-4 sm:mb-6`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        {lines.map((line, index) => {
          const isYang = line % 2 === 1;
          const isChanging = changingLines[index];
          const lineColor = isChanging ? "bg-red-500" : "bg-gold";

          return (
            <motion.div
              key={index}
              className="flex justify-center"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
            >
              {isYang ? (
                <div className={`${lineSize} ${lineColor} rounded-sm`} />
              ) : (
                <div className="flex gap-2 sm:gap-3">
                  <div className={`${lineSize} ${lineColor} rounded-sm`} />
                  <div className={`${lineSize} ${lineColor} rounded-sm`} />
                </div>
              )}
            </motion.div>
          );
        })}
      </motion.div>

      {/* 上下卦信息 */}
      <motion.div
        className="grid grid-cols-2 gap-2 sm:gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <div className="p-2 sm:p-3 border border-ink-border rounded">
          <div className="text-gold text-xs mb-1">上卦</div>
          <div className="text-white text-xs sm:text-sm">
            {upperGua.name}（{upperGua.nature}）
          </div>
        </div>
        <div className="p-2 sm:p-3 border border-ink-border rounded">
          <div className="text-gold text-xs mb-1">下卦</div>
          <div className="text-white text-xs sm:text-sm">
            {lowerGua.name}（{lowerGua.nature}）
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
