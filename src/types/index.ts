import type { AppSchema } from "@/instant.schema";
import type { InstaQLEntity } from "@instantdb/react";

export type Log = InstaQLEntity<AppSchema, "logs">;
