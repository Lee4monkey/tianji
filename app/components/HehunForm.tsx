"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface HehunFormProps {
  onSubmit: (male: BirthData, female: BirthData) => void;
  loading?: boolean;
}

interface BirthData {
  year: number;
  month: number;
  day: number;
  hour: number;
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

function SelectInput({
  value,
  onChange,
  options,
  placeholder,
}: {
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
  placeholder: string;
}) {
  const [open, setOpen] = useState(false);
  const [inputValue, setInputValue] = useState(value);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => { setInputValue(value); }, [value]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
        const matched = options.find((o) => o.label === inputValue || o.value === inputValue);
        if (matched) { onChange(matched.value); setInputValue(matched.label); }
        else { setInputValue(value ? options.find((o) => o.value === value)?.label || "" : ""); }
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [inputValue, value, options, onChange]);

  const filtered = options.filter(
    (o) => o.label.toLowerCase().includes(inputValue.toLowerCase()) || o.value.includes(inputValue)
  );

  const handleInputChange = (v: string) => {
    setInputValue(v); setOpen(true);
    const matched = options.find((o) => o.value === v || o.label === v);
    if (matched) onChange(matched.value);
  };

  const handleSelect = (opt: { value: string; label: string }) => {
    onChange(opt.value); setInputValue(opt.label); setOpen(false);
  };

  const handleFocus = () => {
    setOpen(true);
    setInputValue(value ? options.find((o) => o.value === value)?.label || "" : "");
  };

  return (
    <div ref={ref} className="relative">
      <div className="relative">
        <input
          type="text"
          value={open ? inputValue : (value ? options.find((o) => o.value === value)?.label || "" : "")}
          onChange={(e) => handleInputChange(e.target.value)}
          onFocus={handleFocus}
          placeholder={placeholder}
          className="w-full px-3 py-2.5 pr-8 bg-ink border border-ink-border text-white text-xs sm:text-sm focus:border-gold outline-none"
        />
        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gold/40 text-xs pointer-events-none">▾</span>
      </div>
      <AnimatePresence>
        {open && filtered.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            className="absolute z-50 w-full mt-1 max-h-40 overflow-y-auto bg-ink border border-ink-border shadow-lg"
          >
            {filtered.map((opt) => (
              <div
                key={opt.value}
                onMouseDown={(e) => { e.preventDefault(); handleSelect(opt); }}
                className={`px-3 py-2 text-xs sm:text-sm cursor-pointer transition-colors ${
                  opt.value === value ? "bg-gold/15 text-gold" : "text-white/80 hover:bg-gold/8 hover:text-white"
                }`}
              >
                {opt.label}
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function BirthPicker({
  label,
  icon,
  data,
  onChange,
}: {
  label: string;
  icon: string;
  data: BirthData;
  onChange: (d: BirthData) => void;
}) {
  return (
    <div className="flex-1">
      <div className="text-center mb-3">
        <span className="text-2xl">{icon}</span>
        <span className="text-gold text-sm ml-1.5 font-serif">{label}</span>
      </div>
      <div className="space-y-3">
        <SelectInput
          value={data.year ? String(data.year) : ""}
          onChange={(v) => onChange({ ...data, year: parseInt(v) || 0 })}
          options={yearOptions}
          placeholder="输入或选择年份"
        />
        <div className="grid grid-cols-2 gap-2">
          <SelectInput
            value={data.month ? String(data.month) : ""}
            onChange={(v) => onChange({ ...data, month: parseInt(v) || 0 })}
            options={monthOptions}
            placeholder="月"
          />
          <SelectInput
            value={data.day ? String(data.day) : ""}
            onChange={(v) => onChange({ ...data, day: parseInt(v) || 0 })}
            options={dayOptions}
            placeholder="日"
          />
        </div>
        <SelectInput
          value={data.hour >= 0 ? String(data.hour) : ""}
          onChange={(v) => onChange({ ...data, hour: parseInt(v) })}
          options={hourOptions}
          placeholder="输入或选择时辰"
        />
      </div>
    </div>
  );
}

export default function HehunForm({ onSubmit, loading }: HehunFormProps) {
  const [male, setMale] = useState<BirthData>({ year: 0, month: 0, day: 0, hour: -1 });
  const [female, setFemale] = useState<BirthData>({ year: 0, month: 0, day: 0, hour: -1 });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(male, female);
  };

  const isValid =
    male.year > 0 && male.month > 0 && male.day > 0 && male.hour >= 0 &&
    female.year > 0 && female.month > 0 && female.day > 0 && female.hour >= 0;

  return (
    <motion.div
      className="w-full max-w-2xl mx-auto px-4"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="border-classical p-5 sm:p-6">
        <form onSubmit={handleSubmit}>
          <div className="flex gap-4 sm:gap-6 mb-6">
            <BirthPicker label="男方" icon="♂" data={male} onChange={setMale} />
            <div className="w-px bg-gold/10 self-stretch" />
            <BirthPicker label="女方" icon="♀" data={female} onChange={setFemale} />
          </div>

          <motion.button
            type="submit"
            disabled={loading || !isValid}
            className="w-full px-6 py-3 btn-gold font-serif text-sm disabled:opacity-50 disabled:cursor-not-allowed"
            whileHover={{ scale: loading ? 1 : 1.01 }}
            whileTap={{ scale: loading ? 1 : 0.98 }}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                天机推演中...
              </span>
            ) : (
              "测算姻缘"
            )}
          </motion.button>
        </form>
      </div>
    </motion.div>
  );
}
