"use client";

import { useState } from "react";
import { useAuth } from "@/lib/auth/provider";
import { motion } from "framer-motion";

const REMINDER_TIMES = [
  "20:00",
  "21:00",
  "22:00",
];

const TIMEZONES = [
  { value: "Asia/Tokyo", label: "日本 (東京)" },
  { value: "America/New_York", label: "アメリカ東部" },
  { value: "America/Los_Angeles", label: "アメリカ西部" },
  { value: "Europe/London", label: "イギリス" },
];

export default function SettingsPage() {
  const user = useAuth();
  const [reminderTime, setReminderTime] = useState(user?.reminderTime || "21:00");
  const [timezone, setTimezone] = useState(user?.timezone || "Asia/Tokyo");

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-slate-500">読み込み中...</div>
      </div>
    );
  }

  const handleReminderChange = (time: string) => {
    setReminderTime(time);
    // TODO: Save to db when we have user preferences entity
  };

  const handleTimezoneChange = (tz: string) => {
    setTimezone(tz);
    // TODO: Save to db when we have user preferences entity
  };

  const handleExportData = () => {
    alert("データエクスポート機能は今後実装予定です。");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900">
      <div className="max-w-lg mx-auto px-4 py-8 space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent">
            設定
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-2xl bg-white dark:bg-slate-900/80 shadow-xl border border-slate-200/50 dark:border-slate-800 overflow-hidden"
        >
          <div className="p-6 border-b border-slate-200 dark:border-slate-800">
            <h2 className="font-semibold text-slate-800 dark:text-slate-200">
              記録忘れリマインダー（今後実装予定）
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              毎日の通知時刻（デフォルト 21:00）
            </p>
          </div>
          <div className="p-4 space-y-2">
            {REMINDER_TIMES.map((time) => (
              <button
                key={time}
                type="button"
                onClick={() => handleReminderChange(time)}
                className={`w-full py-3 px-4 rounded-xl text-left font-medium transition-colors min-h-[44px] ${
                  reminderTime === time
                    ? "bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300"
                    : "bg-slate-50 dark:bg-slate-800/50 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                }`}
              >
                {time}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="rounded-2xl bg-white dark:bg-slate-900/80 shadow-xl border border-slate-200/50 dark:border-slate-800 overflow-hidden"
        >
          <div className="p-6 border-b border-slate-200 dark:border-slate-800">
            <h2 className="font-semibold text-slate-800 dark:text-slate-200">
              タイムゾーン
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              記録時刻の表示に使用
            </p>
          </div>
          <div className="p-4">
            <select
              value={timezone}
              onChange={(e) => handleTimezoneChange(e.target.value)}
              className="w-full py-3 px-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 min-h-[44px]"
            >
              {TIMEZONES.map((tz) => (
                <option key={tz.value} value={tz.value}>
                  {tz.label}
                </option>
              ))}
            </select>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-2xl bg-white dark:bg-slate-900/80 shadow-xl border border-slate-200/50 dark:border-slate-800 overflow-hidden"
        >
          <div className="p-6">
            <h2 className="font-semibold text-slate-800 dark:text-slate-200">
              データ管理（今後実装予定）
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 mb-4">
              記録データをエクスポート
            </p>
            <button
              type="button"
              onClick={handleExportData}
              className="w-full py-3 px-4 rounded-xl font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors min-h-[44px]"
            >
              エクスポート
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
