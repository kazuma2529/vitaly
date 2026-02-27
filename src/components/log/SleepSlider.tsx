"use client";

import { motion } from "framer-motion";

interface SleepSliderProps {
  value: number;
  onChange: (value: number) => void;
}

const MIN = 0;
const MAX = 12;
const STEP = 0.5;

export function SleepSlider({ value, onChange }: SleepSliderProps) {
  const steps = Array.from(
    { length: (MAX - MIN) / STEP + 1 },
    (_, i) => MIN + i * STEP
  );

  return (
    <div className="w-full space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
          睡眠時間
        </span>
        <motion.span
          key={value}
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          className="text-2xl font-bold bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent"
        >
          {value}時間
        </motion.span>
      </div>
      <div className="relative">
        <input
          type="range"
          min={MIN}
          max={MAX}
          step={STEP}
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          className="w-full h-3 rounded-full appearance-none cursor-pointer bg-slate-200 dark:bg-slate-700 accent-indigo-500 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-gradient-to-r [&::-webkit-slider-thumb]:from-indigo-500 [&::-webkit-slider-thumb]:to-pink-500 [&::-webkit-slider-thumb]:shadow-lg [&::-webkit-slider-thumb]:cursor-pointer [&::-moz-range-thumb]:w-6 [&::-moz-range-thumb]:h-6 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-gradient-to-r [&::-moz-range-thumb]:from-indigo-500 [&::-moz-range-thumb]:to-pink-500"
        />
        <div className="flex justify-between mt-1 px-1">
          <span className="text-xs text-slate-400">0h</span>
          <span className="text-xs text-slate-400">12h</span>
        </div>
      </div>
      <div className="flex gap-1 flex-wrap justify-center">
        {steps.map((step) => (
          <button
            key={step}
            type="button"
            onClick={() => onChange(step)}
            className={`min-w-[44px] min-h-[44px] rounded-lg text-sm font-medium transition-all ${
              value === step
                ? "bg-indigo-500 text-white scale-110 shadow-md"
                : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700"
            }`}
          >
            {step}
          </button>
        ))}
      </div>
    </div>
  );
}
