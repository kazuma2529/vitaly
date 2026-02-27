"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { format, subDays } from "date-fns";
import { ja } from "date-fns/locale";

interface LogData {
  date: string;
  sleep: number;
  mood: number;
  condition: number;
}

interface WeeklyTrendChartProps {
  logs: LogData[];
}

export function WeeklyTrendChart({ logs }: WeeklyTrendChartProps) {
  const last7Days = Array.from({ length: 7 }, (_, i) =>
    format(subDays(new Date(), 6 - i), "yyyy-MM-dd")
  );

  const chartData = last7Days.map((date) => {
    const log = logs.find((l) => l.date === date);
    return {
      date: format(new Date(date), "M/d", { locale: ja }),
      fullDate: date,
      睡眠: log?.sleep ?? 0,
      気分: log?.mood ?? 0,
      体調: log?.condition ?? 0,
    };
  });

  return (
    <div className="w-full h-[240px]">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
          <XAxis
            dataKey="date"
            stroke="#64748b"
            fontSize={12}
            tickLine={false}
          />
          <YAxis
            stroke="#64748b"
            fontSize={12}
            tickLine={false}
            domain={[0, 12]}
            yAxisId="left"
          />
          <YAxis
            orientation="right"
            stroke="#64748b"
            fontSize={12}
            tickLine={false}
            domain={[1, 5]}
            yAxisId="right"
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "rgb(30 41 59)",
              border: "1px solid rgb(71 85 105)",
              borderRadius: "8px",
            }}
          />
          <Legend />
          <Line
            yAxisId="left"
            type="monotone"
            dataKey="睡眠"
            stroke="#6366f1"
            strokeWidth={2}
            dot={{ fill: "#6366f1", strokeWidth: 0 }}
            activeDot={{ r: 4 }}
          />
          <Line
            yAxisId="right"
            type="monotone"
            dataKey="気分"
            stroke="#ec4899"
            strokeWidth={2}
            dot={{ fill: "#ec4899", strokeWidth: 0 }}
            activeDot={{ r: 4 }}
          />
          <Line
            yAxisId="right"
            type="monotone"
            dataKey="体調"
            stroke="#f59e0b"
            strokeWidth={2}
            dot={{ fill: "#f59e0b", strokeWidth: 0 }}
            activeDot={{ r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
