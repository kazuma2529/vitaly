// Docs: https://www.instantdb.com/docs/modeling-data

import { i } from "@instantdb/react";

const _schema = i.schema({
  entities: {
    $users: i.entity({
      timezone: i.string().optional(),
      reminderTime: i.string().optional(),
    }),
    logs: i.entity({
      userId: i.string().indexed(),
      date: i.string().indexed(),
      sleep: i.number(),
      mood: i.number(),
      condition: i.number(),
      memo: i.string().optional(),
      weather: i.string().optional(),
      dayOfWeek: i.number(),
      createdAt: i.date(),
      updatedAt: i.date(),
    }),
    insights: i.entity({
      userId: i.string().indexed(),
      weekStart: i.string().indexed(),
      content: i.string(),
      createdAt: i.date(),
    }),
  },
  links: {},
});

// This helps TypeScript display nicer intellisense
type _AppSchema = typeof _schema;
interface AppSchema extends _AppSchema {}
const schema: AppSchema = _schema;

export type { AppSchema };
export default schema;
