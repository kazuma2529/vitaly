"use client";

import { useState, useMemo } from "react";
import { useAuth } from "@/lib/auth/provider";
import { db } from "@/lib/db";
import { MonthlyHeatmap } from "@/components/charts/MonthlyHeatmap";
import { CorrelationScatter } from "@/components/charts/CorrelationScatter";
import { AIInsightCard } from "@/components/insights/AIInsightCard";
import { format, subMonths, addMonths } from "date-fns";
import { motion } from "framer-motion";

export default function InsightsPage() {
  const user = useAuth();
  const [selectedMonth, setSelectedMonth] = useState(new Date());

  const { data, isLoading } = db.useQuery({
    logs: {
      $: {
        where: { userId: user?.id || "" },
        order: { date: "desc" },
        limit: 60,
      },
    },
    insights: {
      $: {
        where: { userId: user?.id || "" },
        order: { serverCreatedAt: "desc" },
        limit: 5,
      },
    },
  });

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-slate-500">読み込み中...</div>
      </div>
    );
  }

  const logs = data?.logs ?? [];
  const latestInsight = data?.insights?.[0] ?? null;

  const monthlyLogs = useMemo(() => {
    const monthStr = format(selectedMonth, "yyyy-MM");
    return logs
      .filter((l) => l.date.startsWith(monthStr))
      .map((l) => ({ date: l.date, mood: l.mood }));
  }, [logs, selectedMonth]);

  const correlationLogs = useMemo(
    () => logs.slice(0, 28).map((l) => ({ date: l.date, sleep: l.sleep, mood: l.mood })),
    [logs]
  );

  const hasEnoughData = logs.length >= 14;

  const handleGenerateInsight = async () => {
    const res = await fetch("/api/insights/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId: user.id }),
    });
    if (!res.ok) {
      const data = await res.json();
      alert(data.error || "生成に失敗しました");
      throw new Error(data.error);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-slate-500">読み込み中...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900">
      <div className="max-w-lg mx-auto px-4 py-8 space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent">
            インサイト
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mt-1 text-sm">
            傾向を可視化してパターンを発見
          </p>
        </motion.div>

        {logs.length < 7 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="rounded-2xl bg-slate-100 dark:bg-slate-800 p-8 text-center"
          >
            <p className="text-slate-600 dark:text-slate-400">
              もう少しデータを溜めてください。
              <br />
              7日分の記録があるとグラフが表示されます。
            </p>
          </motion.div>
        ) : (
          <>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="rounded-2xl bg-white dark:bg-slate-900/80 shadow-xl border border-slate-200/50 dark:border-slate-800 p-6"
            >
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-200">
                  月次カレンダー
                </h2>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedMonth((m) => subMonths(m, 1))}
                    className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-400"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedMonth((m) => addMonths(m, 1))}
                    className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-400"
                  >
                    →
                  </button>
                </div>
              </div>
              <MonthlyHeatmap logs={monthlyLogs} month={selectedMonth} />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="rounded-2xl bg-white dark:bg-slate-900/80 shadow-xl border border-slate-200/50 dark:border-slate-800 p-6"
            >
              <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-4">
                睡眠 × 気分 の相関
              </h2>
              <CorrelationScatter logs={correlationLogs} />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <AIInsightCard
                content={latestInsight?.content ?? null}
                canGenerate={hasEnoughData}
                hasEnoughData={hasEnoughData}
                onGenerate={handleGenerateInsight}
              />
            </motion.div>
          </>
        )}
      </div>
    </div>
  );
}
