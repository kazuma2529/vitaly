"use client";

import { useState } from "react";
import { motion } from "framer-motion";

interface AIInsightCardProps {
  content: string | null;
  isLoading?: boolean;
  onGenerate: () => Promise<void>;
  canGenerate: boolean;
  hasEnoughData: boolean;
}

export function AIInsightCard({
  content,
  isLoading,
  onGenerate,
  canGenerate,
  hasEnoughData,
}: AIInsightCardProps) {
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    if (!canGenerate || isGenerating) return;
    setIsGenerating(true);
    try {
      await onGenerate();
    } finally {
      setIsGenerating(false);
    }
  };

  if (!hasEnoughData) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 p-6"
      >
        <h3 className="text-lg font-semibold text-amber-800 dark:text-amber-300 mb-2">
          AIアドバイス
        </h3>
        <p className="text-amber-700 dark:text-amber-400 text-sm">
          もう少しデータを溜めてください。14日分の記録が溜まるとAIによる週次アドバイスが有効になります。
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl bg-gradient-to-br from-violet-500/10 to-fuchsia-500/10 dark:from-violet-950/50 dark:to-fuchsia-950/50 border border-violet-200 dark:border-violet-800 p-6"
    >
      <h3 className="text-lg font-semibold text-violet-800 dark:text-violet-300 mb-3 flex items-center gap-2">
        <span>✨</span> AIアドバイス
      </h3>

      {isLoading || isGenerating ? (
        <div className="space-y-2">
          <div className="h-4 bg-violet-200 dark:bg-violet-800 rounded animate-pulse" />
          <div className="h-4 bg-violet-200 dark:bg-violet-800 rounded animate-pulse w-4/5" />
          <div className="h-4 bg-violet-200 dark:bg-violet-800 rounded animate-pulse w-3/5" />
        </div>
      ) : content ? (
        <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed whitespace-pre-wrap">
          {content}
        </p>
      ) : (
        <p className="text-slate-500 dark:text-slate-400 text-sm mb-4">
          アドバイスを生成しましょう
        </p>
      )}

      <button
        onClick={handleGenerate}
        disabled={isLoading || isGenerating}
        className="mt-4 w-full py-3 rounded-xl font-medium bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isGenerating ? "生成中..." : content ? "新しいアドバイスを生成" : "アドバイスを生成"}
      </button>
    </motion.div>
  );
}
