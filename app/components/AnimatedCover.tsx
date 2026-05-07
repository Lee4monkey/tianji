"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useState, useEffect } from "react";

const trigrams = [
  { name: "乾", symbol: "☰", meaning: "天" },
  { name: "坤", symbol: "☷", meaning: "地" },
  { name: "震", symbol: "☳", meaning: "雷" },
  { name: "巽", symbol: "☴", meaning: "风" },
  { name: "坎", symbol: "☵", meaning: "水" },
  { name: "离", symbol: "☲", meaning: "火" },
  { name: "艮", symbol: "☶", meaning: "山" },
  { name: "兑", symbol: "☱", meaning: "泽" },
];

const features = [
  { icon: "☰", title: "八字排盘", desc: "四柱推命，五行分析", href: "/bazi" },
  { icon: "☷", title: "易经问卦", desc: "六十四卦，趋吉避凶", href: "/yijing" },
  { icon: "☶", title: "风水堪舆", desc: "藏风聚气，家宅平安", href: "/fengshui" },
  { icon: "☲", title: "问道天机", desc: "老道指点，答疑解惑", href: "/chat" },
  { icon: "☯", title: "八字合婚", desc: "姻缘配对，天定良缘", href: "/hehun" },
];

export default function AnimatedCover() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="relative min-h-dvh flex flex-col items-center justify-center overflow-hidden bg-black safe-area-inset">
      {/* 背景粒子效果 */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 25 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-gold rounded-full"
            style={{
              left: `${10 + (i * 37) % 80}%`,
              top: `${5 + (i * 53) % 90}%`,
            }}
            animate={{
              opacity: [0, 0.8, 0],
              scale: [0, 1.2, 0],
            }}
            transition={{
              duration: 4 + (i % 3),
              repeat: Infinity,
              delay: i * 0.4,
            }}
          />
        ))}
      </div>

      {/* 背景八卦图案 - 外圈 */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div
          className="relative w-[70vmin] h-[70vmin] max-w-[500px] max-h-[500px]"
          animate={{ rotate: 360 }}
          transition={{ duration: 180, repeat: Infinity, ease: "linear" }}
        >
          <svg className="absolute inset-0 w-full h-full opacity-[0.08]" viewBox="0 0 400 400">
            <circle cx="200" cy="200" r="195" fill="none" stroke="#c9a96e" strokeWidth="0.5" />
            <circle cx="200" cy="200" r="185" fill="none" stroke="#c9a96e" strokeWidth="0.3" strokeDasharray="4 8" />
            <circle cx="200" cy="200" r="175" fill="none" stroke="#c9a96e" strokeWidth="0.3" />
            {trigrams.map((trigram, index) => {
              const angle = (index * 360) / 8 - 90;
              const radians = (angle * Math.PI) / 180;
              const radius = 170;
              const x = 200 + Math.cos(radians) * radius;
              const y = 200 + Math.sin(radians) * radius;

              return (
                <text
                  key={trigram.name}
                  x={x}
                  y={y}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill="#c9a96e"
                  fontSize="18"
                  fontFamily="serif"
                >
                  {trigram.symbol}
                </text>
              );
            })}
          </svg>
        </motion.div>
      </div>

      {/* 太极图 - 内圈 */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div
          className="w-[25vmin] h-[25vmin] max-w-[180px] max-h-[180px] opacity-[0.12]"
          animate={{ rotate: -360 }}
          transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
        >
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <circle cx="50" cy="50" r="48" fill="none" stroke="#c9a96e" strokeWidth="0.8" />
            <path
              d="M50 2 A48 48 0 0 1 50 98 A24 24 0 0 1 50 50 A24 24 0 0 0 50 2"
              fill="#c9a96e"
            />
            <circle cx="50" cy="26" r="5" fill="#0a0a0a" />
            <circle cx="50" cy="74" r="5" fill="#c9a96e" />
          </svg>
        </motion.div>
      </div>

      {/* 主内容 */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto w-full">
        {/* 标题区域 */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="mb-4 sm:mb-6 md:mb-8"
        >
          <h1 className="text-[12vmin] sm:text-[11vmin] md:text-[8rem] lg:text-[9rem] font-serif text-gold-gradient leading-none tracking-[0.12em] sm:tracking-[0.15em]">
            天机
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1.2 }}
          className="mb-8 sm:mb-10 md:mb-14"
        >
          <p className="text-[3vmin] sm:text-[2.2vmin] md:text-lg lg:text-xl text-gold/80 font-serif tracking-[0.5em] sm:tracking-[0.8em]">
            不可泄漏
          </p>
          <motion.div
            className="w-16 sm:w-24 md:w-28 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent mx-auto mt-4 sm:mt-5"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 1.2, duration: 1, ease: "easeOut" }}
          />
        </motion.div>

        {/* 功能入口卡片 */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-5 gap-2 sm:gap-3 mb-8 sm:mb-10 md:mb-14 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.8, ease: "easeOut" }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.6 + index * 0.12, ease: "easeOut" }}
            >
              <Link
                href={feature.href}
                className="group block p-3 sm:p-4 md:p-5 border border-gold/[0.15] hover:border-gold/50 bg-black/40 hover:bg-gold/[0.04] transition-all duration-500 backdrop-blur-sm"
              >
                <div className="text-xl sm:text-2xl md:text-3xl mb-1.5 sm:mb-2 text-gold/70 group-hover:text-gold group-hover:scale-110 transition-all duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-[11px] sm:text-xs md:text-sm font-serif text-gold/80 group-hover:text-gold transition-colors mb-0.5">
                  {feature.title}
                </h3>
                <p className="text-[9px] sm:text-[10px] md:text-xs text-gray-500 group-hover:text-gray-400 transition-colors">
                  {feature.desc}
                </p>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* 底部装饰文字 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2, duration: 1.5 }}
          className="text-gray-600 text-[9px] sm:text-[10px] md:text-xs tracking-wider"
        >
          <p className="mb-1.5 font-serif">周易 · 八卦 · 八字 · 风水</p>
          <p className="text-gray-700">仅供参考娱乐 · 请理性看待</p>
        </motion.div>
      </div>

      {/* 底部渐变遮罩 */}
      <div className="absolute bottom-0 left-0 right-0 h-16 sm:h-20 bg-gradient-to-t from-black to-transparent pointer-events-none" />
    </div>
  );
}
