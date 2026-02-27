"use client";

import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { mean, pearsonCorrelation } from "@/lib/utils/stats";

interface LogEntry {
  date: string;
  sleep: number;
  mood: number;
}

interface CorrelationScatterProps {
  logs: LogEntry[];
}

const COLORS = ["#6366f1", "#ec4899", "#f59e0b", "#10b981", "#8b5cf6"];

export function CorrelationScatter({ logs }: CorrelationScatterProps) {
  const data = logs.map((l) => ({
    x: l.sleep,
    y: l.mood,
    date: l.date,
    name: l.date,
  }));

  const avgSleep = mean(logs.map((l) => l.sleep));
  const avgMood = mean(logs.map((l) => l.mood));
  const correlation =
    logs.length >= 2
      ? pearsonCorrelation(
          logs.map((l) => l.sleep),
          logs.map((l) => l.mood)
        )
      : 0;

  return (
    <div className="w-full space-y-4">
      <div className="h-[220px]">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
            <XAxis
              type="number"
              dataKey="x"
              name="睡眠"
              unit="h"
              domain={[0, 12]}
              stroke="#64748b"
              fontSize={12}
            />
            <YAxis
              type="number"
              dataKey="y"
              name="気分"
              domain={[1, 5]}
              stroke="#64748b"
              fontSize={12}
            />
            <Tooltip
              cursor={{ strokeDasharray: "3 3" }}
              content={({ payload }) => {
                if (payload?.[0]) {
                  const p = payload[0].payload;
                  return (
                    <div className="bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-sm shadow-lg">
                      <p className="text-slate-300">日付: {p.date}</p>
                      <p className="text-slate-300">
                        睡眠: {p.x}h / 気分: {p.y}
                      </p>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Scatter data={data} fill="#6366f1">
              {data.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
      </div>
      <div className="text-sm text-slate-600 dark:text-slate-400 space-y-1">
        <p>
          平均睡眠: <strong className="text-slate-800 dark:text-slate-200">{avgSleep.toFixed(1)}時間</strong>
        </p>
        <p>
          平均気分: <strong className="text-slate-800 dark:text-slate-200">{avgMood.toFixed(1)}/5</strong>
        </p>
        <p>
          相関係数: <strong className="text-slate-800 dark:text-slate-200">{correlation.toFixed(2)}</strong>
          {correlation > 0.3 && " （睡眠が多い日は気分が良い傾向）"}
          {correlation < -0.3 && " （睡眠が少ない日は気分が下がる傾向）"}
          {correlation >= -0.3 && correlation <= 0.3 && correlation !== 0 && " （明確な相関は見られません）"}
        </p>
      </div>
    </div>
  );
}
