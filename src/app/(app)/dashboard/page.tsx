"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useAuth } from "@/lib/auth/provider";
import { db } from "@/lib/db";
import { WeeklyTrendChart } from "@/components/charts/WeeklyTrendChart";
import { getTodayString, getDayOfWeek } from "@/lib/utils/date";
import { format, subDays } from "date-fns";
import { motion } from "framer-motion";

function calculateStreak(logDates: string[]): number {
  if (logDates.length === 0) return 0;
  const sorted = [...new Set(logDates)].sort((a, b) => b.localeCompare(a));
  const today = getTodayString();
  if (!sorted.includes(today)) return 0;

  let streak = 0;
  let current = new Date(today);

  for (const dateStr of sorted) {
    const expected = format(current, "yyyy-MM-dd");
    if (dateStr === expected) {
      streak++;
      current = subDays(current, 1);
    } else {
      break;
    }
  }
  return streak;
}

export default function DashboardPage() {
  const user = useAuth();
  const today = getTodayString();

  const { data, isLoading } = db.useQuery({
    logs: {
      $: {
        where: { userId: user?.id || "" },
        order: { date: "desc" },
        limit: 30,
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
  const weeklyLogs = useMemo(() => {
    return logs.filter((log) => {
      const logDate = new Date(log.date);
      const weekAgo = subDays(new Date(), 7);
      return logDate >= weekAgo;
    });
  }, [logs]);

  const todayLog = useMemo(() => logs.find((l) => l.date === today), [logs, today]);
  const streak = useMemo(
    () => calculateStreak(logs.map((l) => l.date)),
    [logs]
  );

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
            Vitaly
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mt-1 text-sm">
            今日の体調を記録しよう
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className=" rounded-2xl bg-gradient-to-br from-indigo-500 to-pink-500 p-6 text-white shadow-xl"
        >
          <div className="flex justify-between items-center">
            <div>
              <p className="text-indigo-100 text-sm">連続記録日数</p>
              <p className="text-4xl font-bold mt-1">{streak}日</p>
            </div>
            <span className="text-6xl">🔥</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="rounded-2xl bg-white dark:bg-slate-900/80 shadow-xl border border-slate-200/50 dark:border-slate-800 p-6"
        >
          <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-4">
            週次トレンド
          </h2>
          <WeeklyTrendChart logs={weeklyLogs} />
        </motion.div>

        {todayLog ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 p-6"
          >
            <h2 className="text-lg font-semibold text-emerald-800 dark:text-emerald-300 mb-3">
              今日の記録
            </h2>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                  {todayLog.sleep}h
                </p>
                <p className="text-xs text-emerald-700 dark:text-emerald-500">
                  睡眠
                </p>
              </div>
              <div>
                <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                  {todayLog.mood}/5
                </p>
                <p className="text-xs text-emerald-700 dark:text-emerald-500">
                  気分
                </p>
              </div>
              <div>
                <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                  {todayLog.condition}/5
                </p>
                <p className="text-xs text-emerald-700 dark:text-emerald-500">
                  体調
                </p>
              </div>
            </div>
            <Link
              href="/log"
              className="block mt-4 text-center text-sm text-emerald-600 dark:text-emerald-400 hover:underline"
            >
              記録を編集 →
            </Link>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Link
              href="/log"
              className="block w-full py-4 rounded-xl font-bold text-lg text-center bg-gradient-to-r from-indigo-500 to-pink-500 text-white shadow-lg hover:shadow-xl transition-all"
            >
              今日の記録をする →
            </Link>
          </motion.div>
        )}
      </div>
    </div>
  );
}
