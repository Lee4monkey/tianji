"use client";

import { useState } from "react";
import { motion } from "framer-motion";

interface BaziFormProps {
  onSubmit: (data: {
    year: number;
    month: number;
    day: number;
    hour: number;
  }) => void;
  loading?: boolean;
}

const hours = [
  { value: "0", label: "子时", time: "23:00-01:00" },
  { value: "1", label: "丑时", time: "01:00-03:00" },
  { value: "3", label: "寅时", time: "03:00-05:00" },
  { value: "5", label: "卯时", time: "05:00-07:00" },
  { value: "7", label: "辰时", time: "07:00-09:00" },
  { value: "9", label: "巳时", time: "09:00-11:00" },
  { value: "11", label: "午时", time: "11:00-13:00" },
  { value: "13", label: "未时", time: "13:00-15:00" },
  { value: "15", label: "申时", time: "15:00-17:00" },
  { value: "17", label: "酉时", time: "17:00-19:00" },
  { value: "19", label: "戌时", time: "19:00-21:00" },
  { value: "21", label: "亥时", time: "21:00-23:00" },
];

export default function BaziForm({ onSubmit, loading }: BaziFormProps) {
  const [year, setYear] = useState("");
  const [month, setMonth] = useState("");
  const [day, setDay] = useState("");
  const [hour, setHour] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      year: parseInt(year),
      month: parseInt(month),
      day: parseInt(day),
      hour: parseInt(hour),
    });
  };

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 100 }, (_, i) => currentYear - i);

  return (
    <motion.div
      className="w-full max-w-md mx-auto px-4"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="border-classical p-5 sm:p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* 年份 */}
          <div>
            <label className="block text-gold/80 text-xs mb-1.5 font-serif">出生年份</label>
            <select
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="w-full px-3 py-2.5 bg-ink border border-ink-border text-white text-sm focus:border-gold"
              required
            >
              <option value="">请选择年份</option>
              {years.map((y) => (
                <option key={y} value={y}>
                  {y}年
                </option>
              ))}
            </select>
          </div>

          {/* 月份和日期 */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-gold/80 text-xs mb-1.5 font-serif">月份</label>
              <select
                value={month}
                onChange={(e) => setMonth(e.target.value)}
                className="w-full px-3 py-2.5 bg-ink border border-ink-border text-white text-sm focus:border-gold"
                required
              >
                <option value="">月份</option>
                {Array.from({ length: 12 }, (_, i) => (
                  <option key={i + 1} value={i + 1}>
                    {i + 1}月
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-gold/80 text-xs mb-1.5 font-serif">日期</label>
              <select
                value={day}
                onChange={(e) => setDay(e.target.value)}
                className="w-full px-3 py-2.5 bg-ink border border-ink-border text-white text-sm focus:border-gold"
                required
              >
                <option value="">日期</option>
                {Array.from({ length: 31 }, (_, i) => (
                  <option key={i + 1} value={i + 1}>
                    {i + 1}日
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* 时辰 */}
          <div>
            <label className="block text-gold/80 text-xs mb-1.5 font-serif">出生时辰</label>
            <select
              value={hour}
              onChange={(e) => setHour(e.target.value)}
              className="w-full px-3 py-2.5 bg-ink border border-ink-border text-white text-sm focus:border-gold"
              required
            >
              <option value="">请选择时辰</option>
              {hours.map((h) => (
                <option key={h.value} value={h.value}>
                  {h.label}（{h.time}）
                </option>
              ))}
            </select>
          </div>

          {/* 提交按钮 */}
          <motion.button
            type="submit"
            disabled={loading}
            className="w-full mt-5 px-6 py-3 btn-gold font-serif text-sm disabled:opacity-50 disabled:cursor-not-allowed"
            whileHover={{ scale: loading ? 1 : 1.01 }}
            whileTap={{ scale: loading ? 1 : 0.98 }}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                天机推演中...
              </span>
            ) : (
              "开始排盘"
            )}
          </motion.button>
        </form>
      </div>
    </motion.div>
  );
}
