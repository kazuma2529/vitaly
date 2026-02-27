import { NextRequest } from "next/server";
import { init } from "@instantdb/admin";
import { id } from "@instantdb/admin";
import schema from "@/instant.schema";
import { generateInsight } from "@/lib/deepseek/client";
import { getMonday } from "@/lib/utils/date";

const adminDb = init({
  appId: process.env.NEXT_PUBLIC_INSTANT_APP_ID!,
  adminToken: process.env.INSTANT_APP_ADMIN_TOKEN!,
  schema,
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { userId } = body;

    if (!userId) {
      return Response.json({ error: "userId is required" }, { status: 400 });
    }

    const { logs } = await adminDb.query({
      logs: {
        $: {
          where: { userId },
          order: { date: "desc" },
          limit: 28,
        },
      },
    });

    if (logs.length < 14) {
      return Response.json(
        { error: "最低14日分のデータが必要です" },
        { status: 400 }
      );
    }

    const logsForAI = logs.map((l) => ({
      date: l.date,
      sleep: l.sleep,
      mood: l.mood,
      condition: l.condition,
      memo: l.memo,
    }));

    const content = await generateInsight(logsForAI);

    const weekStart = getMonday(new Date())
      .toISOString()
      .split("T")[0];
    const now = new Date();

    adminDb.transact(
      adminDb.tx.insights[id()].update({
        userId,
        weekStart,
        content,
        createdAt: now,
      })
    );

    return Response.json({ content });
  } catch (err) {
    console.error("Insight generation error:", err);
    return Response.json(
      { error: err instanceof Error ? err.message : "Unknown error" },
      { status: 500 }
    );
  }
}
