import fs from "fs";
import path from "path";
import type { DayMeta } from "@/shared/lib/types";

export function getAllDays(): (DayMeta & { slug: string })[] {
  const daysDir = path.join(process.cwd(), "app/days");

  if (!fs.existsSync(daysDir)) return [];

  const entries = fs
    .readdirSync(daysDir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();

  const days: (DayMeta & { slug: string })[] = [];

  for (const slug of entries) {
    try {
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      const meta: DayMeta = require(`@/app/days/${slug}/meta`).default;
      days.push({ ...meta, slug });
    } catch {
      // skip days without meta
    }
  }

  return days;
}
