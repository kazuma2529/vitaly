"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/lib/auth/provider";
import { db } from "@/lib/db";
import { id } from "@instantdb/react";
import { SleepSlider } from "@/components/log/SleepSlider";
import { MoodSelector } from "@/components/log/MoodSelector";
import { ConditionSelector } from "@/components/log/ConditionSelector";
import { getTodayString, getDayOfWeek } from "@/lib/utils/date";
import { motion } from "framer-motion";

export default function LogPage() {
  const user = useAuth();
  const today = getTodayString();

  const { data, isLoading } = db.useQuery({
    logs: {
      $: {
        where: { userId: user?.id || "", date: today },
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

  const existingLog = data?.logs?.[0] ?? null;

  const [sleep, setSleep] = useState(7);
  const [mood, setMood] = useState<number | null>(null);
  const [condition, setCondition] = useState<number | null>(null);
  const [memo, setMemo] = useState("");

  useEffect(() => {
    if (existingLog) {
      setSleep(existingLog.sleep);
      setMood(existingLog.mood);
      setCondition(existingLog.condition);
      setMemo(existingLog.memo ?? "");
    }
  }, [existingLog?.id]);

  const canSave =
    mood !== null &&
    condition !== null &&
    mood >= 1 &&
    mood <= 5 &&
    condition >= 1 &&
    condition <= 5;

  const handleSave = () => {
    if (!canSave) return;

    const now = new Date();

    if (existingLog) {
      db.transact(
        db.tx.logs[existingLog.id].update({
          sleep,
          mood: mood!,
          condition: condition!,
          memo: memo.slice(0, 100) || undefined,
          updatedAt: now,
        })
      );
    } else {
      db.transact(
        db.tx.logs[id()].update({
          userId: user.id,
          date: today,
          sleep,
          mood: mood!,
          condition: condition!,
          memo: memo.slice(0, 100) || undefined,
          dayOfWeek: getDayOfWeek(now),
          createdAt: now,
          updatedAt: now,
        })
      );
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
            今日の記録
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mt-1 text-sm">
            {existingLog ? "記録を編集できます" : "3タップで記録完了"}
          </p>
        </motion.div>

        {existingLog && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 px-4 py-3 text-center"
          >
            <span className="text-emerald-700 dark:text-emerald-400 text-sm font-medium">
              ✓ 今日はもう記録済みです
            </span>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-8 p-6 rounded-2xl bg-white/80 dark:bg-slate-900/80 shadow-xl border border-slate-200/50 dark:border-slate-800 backdrop-blur"
        >
          <SleepSlider value={sleep} onChange={setSleep} />
          <MoodSelector value={mood} onChange={setMood} />
          <ConditionSelector value={condition} onChange={setCondition} />

          <div className="space-y-2">
            <label
              htmlFor="memo"
              className="text-sm font-medium text-slate-600 dark:text-slate-400"
            >
              ひとことメモ（任意・100文字まで）
            </label>
            <textarea
              id="memo"
              value={memo}
              onChange={(e) => setMemo(e.target.value.slice(0, 100))}
              placeholder="今日の出来事や気づきを..."
              maxLength={100}
              className="w-full min-h-[80px] px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none text-sm"
            />
            <span className="text-xs text-slate-400">{memo.length}/100</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <button
            onClick={handleSave}
            disabled={!canSave}
            className={`w-full py-4 rounded-xl font-bold text-lg transition-all min-h-[52px] ${
              canSave
                ? "bg-gradient-to-r from-indigo-500 to-pink-500 text-white shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]"
                : "bg-slate-200 dark:bg-slate-700 text-slate-500 cursor-not-allowed"
            }`}
          >
            {existingLog ? "記録を更新" : "記録する"}
          </button>
        </motion.div>
      </div>
    </div>
  );
}
