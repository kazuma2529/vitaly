"use client";

import { motion } from "framer-motion";

interface MoodSelectorProps {
  value: number | null;
  onChange: (value: number) => void;
}

const MOODS = [
  { value: 1, emoji: "😩", label: "最悪", color: "from-red-500 to-rose-500" },
  { value: 2, emoji: "😟", label: "悪い", color: "from-orange-500 to-amber-500" },
  { value: 3, emoji: "😐", label: "普通", color: "from-yellow-500 to-lime-500" },
  { value: 4, emoji: "😊", label: "良い", color: "from-emerald-500 to-teal-500" },
  { value: 5, emoji: "😄", label: "最高", color: "from-green-500 to-emerald-600" },
];

export function MoodSelector({ value, onChange }: MoodSelectorProps) {
  return (
    <div className="w-full space-y-3">
      <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
        気分
      </span>
      <div className="flex gap-2 justify-between">
        {MOODS.map(({ value: v, emoji, label, color }) => (
          <motion.button
            key={v}
            type="button"
            onClick={() => onChange(v)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`flex flex-col items-center justify-center min-w-[56px] min-h-[56px] rounded-xl transition-colors ${
              value === v
                ? `bg-gradient-to-br ${color} text-white shadow-lg ring-2 ring-offset-2 ring-indigo-400/50`
                : "bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700"
            }`}
          >
            <span className="text-2xl">{emoji}</span>
            <span className="text-xs mt-0.5 opacity-90">{label}</span>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
