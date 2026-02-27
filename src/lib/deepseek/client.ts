export interface LogForInsight {
  date: string;
  sleep: number;
  mood: number;
  condition: number;
  memo?: string;
}

export async function generateInsight(logs: LogForInsight[]): Promise<string> {
  const response = await fetch("https://api.deepseek.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.DEEPSEEK_API_KEY}`,
    },
    body: JSON.stringify({
      model: "deepseek-chat",
      messages: [
        {
          role: "system",
          content:
            "あなたは健康管理アプリのアドバイザーです。ユーザーの体調ログから傾向を分析し、親しみやすく前向きなアドバイスを200〜300文字で提供してください。医療的断言は避け、「〜の可能性があります」「〜の傾向が見られます」といった表現を使ってください。",
        },
        {
          role: "user",
          content: `以下は過去14日間の体調ログです:\n${JSON.stringify(logs, null, 2)}\n\nこのデータから傾向を分析し、改善提案をしてください。`,
        },
      ],
      temperature: 0.7,
    }),
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`DeepSeek API error: ${err}`);
  }

  const data = (await response.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  return data.choices?.[0]?.message?.content ?? "";
}
