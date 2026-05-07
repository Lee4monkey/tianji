"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface BaziFormProps {
  onSubmit: (data: {
    year: number;
    month: number;
    day: number;
    hour: number;
    gender: "male" | "female";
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

function SelectInput({
  label,
  value,
  onChange,
  options,
  placeholder,
  suffix,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
  placeholder: string;
  suffix?: string;
}) {
  const [open, setOpen] = useState(false);
  const [inputValue, setInputValue] = useState(value);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setInputValue(value);
  }, [value]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
        // 如果输入了有效值，同步
        const matched = options.find(
          (o) => o.label === inputValue || o.value === inputValue
        );
        if (matched) {
          onChange(matched.value);
          setInputValue(matched.label);
        } else {
          setInputValue(value ? options.find((o) => o.value === value)?.label || "" : "");
        }
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [inputValue, value, options, onChange]);

  const filtered = options.filter(
    (o) =>
      o.label.toLowerCase().includes(inputValue.toLowerCase()) ||
      o.value.includes(inputValue)
  );

  const handleInputChange = (v: string) => {
    setInputValue(v);
    setOpen(true);
    // 如果精确匹配到某个选项，直接选中
    const matched = options.find((o) => o.value === v || o.label === v);
    if (matched) {
      onChange(matched.value);
    }
  };

  const handleSelect = (opt: { value: string; label: string }) => {
    onChange(opt.value);
    setInputValue(opt.label);
    setOpen(false);
  };

  const handleFocus = () => {
    setOpen(true);
    setInputValue(value ? options.find((o) => o.value === value)?.label || "" : "");
  };

  return (
    <div ref={ref} className="relative">
      <label className="block text-gold/80 text-xs mb-1.5 font-serif">{label}</label>
      <div className="relative">
        <input
          type="text"
          value={open ? inputValue : (value ? options.find((o) => o.value === value)?.label || "" : "")}
          onChange={(e) => handleInputChange(e.target.value)}
          onFocus={handleFocus}
          placeholder={placeholder}
          className="w-full px-3 py-2.5 pr-8 bg-ink border border-ink-border text-white text-sm focus:border-gold outline-none"
        />
        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gold/40 text-xs pointer-events-none">
          ▾
        </span>
      </div>
      <AnimatePresence>
        {open && filtered.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            className="absolute z-50 w-full mt-1 max-h-48 overflow-y-auto bg-ink border border-ink-border shadow-lg"
          >
            {filtered.map((opt) => (
              <div
                key={opt.value}
                onMouseDown={(e) => {
                  e.preventDefault();
                  handleSelect(opt);
                }}
                className={`px-3 py-2 text-sm cursor-pointer transition-colors ${
                  opt.value === value
                    ? "bg-gold/15 text-gold"
                    : "text-white/80 hover:bg-gold/8 hover:text-white"
                }`}
              >
                {opt.label}
                {suffix && <span className="text-gold/40 text-xs ml-1.5">{suffix}</span>}
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function BaziForm({ onSubmit, loading }: BaziFormProps) {
  const [gender, setGender] = useState<"male" | "female">("male");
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
      gender,
    });
  };

  const currentYear = new Date().getFullYear();
  const yearOptions = Array.from({ length: 100 }, (_, i) => ({
    value: String(currentYear - i),
    label: `${currentYear - i}年`,
  }));
  const monthOptions = Array.from({ length: 12 }, (_, i) => ({
    value: String(i + 1),
    label: `${i + 1}月`,
  }));
  const dayOptions = Array.from({ length: 31 }, (_, i) => ({
    value: String(i + 1),
    label: `${i + 1}日`,
  }));
  const hourOptions = hours.map((h) => ({
    value: h.value,
    label: `${h.label}（${h.time}）`,
  }));

  const isValid =
    parseInt(year) > 0 &&
    parseInt(month) > 0 &&
    parseInt(day) > 0 &&
    hour !== "";

  return (
    <motion.div
      className="w-full max-w-md mx-auto px-4"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="border-classical p-5 sm:p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* 性别 */}
          <div>
            <label className="block text-gold/80 text-xs mb-1.5 font-serif">性别</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setGender("male")}
                className={`px-3 py-2.5 border text-sm font-serif transition-all ${
                  gender === "male"
                    ? "border-gold bg-gold/10 text-gold"
                    : "border-ink-border bg-ink text-white/60 hover:border-gold/40"
                }`}
              >
                ♂ 男
              </button>
              <button
                type="button"
                onClick={() => setGender("female")}
                className={`px-3 py-2.5 border text-sm font-serif transition-all ${
                  gender === "female"
                    ? "border-gold bg-gold/10 text-gold"
                    : "border-ink-border bg-ink text-white/60 hover:border-gold/40"
                }`}
              >
                ♀ 女
              </button>
            </div>
          </div>

          {/* 年份 */}
          <SelectInput
            label="出生年份"
            value={year}
            onChange={setYear}
            options={yearOptions}
            placeholder="输入或选择年份"
          />

          {/* 月份和日期 */}
          <div className="grid grid-cols-2 gap-3">
            <SelectInput
              label="月份"
              value={month}
              onChange={setMonth}
              options={monthOptions}
              placeholder="月"
            />
            <SelectInput
              label="日期"
              value={day}
              onChange={setDay}
              options={dayOptions}
              placeholder="日"
            />
          </div>

          {/* 时辰 */}
          <SelectInput
            label="出生时辰"
            value={hour}
            onChange={setHour}
            options={hourOptions}
            placeholder="输入或选择时辰"
            suffix=""
          />

          {/* 提交按钮 */}
          <motion.button
            type="submit"
            disabled={loading || !isValid}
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
