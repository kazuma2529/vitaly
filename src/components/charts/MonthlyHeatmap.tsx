"use client";

import { useMemo } from "react";
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth } from "date-fns";
import { ja } from "date-fns/locale";

interface LogEntry {
  date: string;
  mood: number;
}

interface MonthlyHeatmapProps {
  logs: LogEntry[];
  month: Date;
  onDayClick?: (date: string) => void;
}

const MOOD_COLORS: Record<number, string> = {
  1: "bg-red-500 dark:bg-red-600",
  2: "bg-orange-400 dark:bg-orange-500",
  3: "bg-yellow-400 dark:bg-yellow-500",
  4: "bg-emerald-400 dark:bg-emerald-500",
  5: "bg-green-500 dark:bg-green-600",
};

export function MonthlyHeatmap({ logs, month, onDayClick }: MonthlyHeatmapProps) {
  const logMap = useMemo(() => {
    const m: Record<string, number> = {};
    logs.forEach((l) => {
      m[l.date] = l.mood;
    });
    return m;
  }, [logs]);

  const { days, startPadding } = useMemo(() => {
    const start = startOfMonth(month);
    const end = endOfMonth(month);
    const allDays = eachDayOfInterval({ start, end });
    const firstDayOfWeek = start.getDay();
    const startPadding = firstDayOfWeek === 0 ? 6 : firstDayOfWeek - 1;

    return { days: allDays, startPadding };
  }, [month]);

  const weekDays = ["月", "火", "水", "木", "金", "土", "日"];

  return (
    <div className="w-full">
      <div className="text-center text-sm font-medium text-slate-600 dark:text-slate-400 mb-3">
        {format(month, "yyyy年M月", { locale: ja })}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {weekDays.map((d) => (
          <div
            key={d}
            className="text-center text-xs text-slate-500 dark:text-slate-400"
          >
            {d}
          </div>
        ))}
        {Array.from({ length: startPadding }).map((_, i) => (
          <div key={`pad-${i}`} className="aspect-square" />
        ))}
        {days.map((day) => {
          const dateStr = format(day, "yyyy-MM-dd");
          const mood = logMap[dateStr];
          const isCurrentMonth = isSameMonth(day, month);

          return (
            <button
              key={dateStr}
              type="button"
              onClick={() => onDayClick?.(dateStr)}
              className={`aspect-square min-w-[36px] min-h-[36px] rounded-lg flex items-center justify-center text-xs font-medium transition-transform hover:scale-110 ${
                mood
                  ? `${MOOD_COLORS[mood] ?? "bg-slate-300"} text-white`
                  : "bg-slate-100 dark:bg-slate-800 text-slate-400"
              } ${!isCurrentMonth ? "opacity-50" : ""}`}
              title={mood ? `${dateStr}: 気分 ${mood}/5` : dateStr}
            >
              {format(day, "d")}
            </button>
          );
        })}
      </div>
      <div className="flex justify-center gap-2 mt-3 text-xs text-slate-500 dark:text-slate-400">
        <span>悪い</span>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((m) => (
            <div
              key={m}
              className={`w-4 h-4 rounded ${MOOD_COLORS[m]}`}
            />
          ))}
        </div>
        <span>良い</span>
      </div>
    </div>
  );
}
