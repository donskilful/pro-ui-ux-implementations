import fs from "fs";
import path from "path";

const daysDir = path.join(process.cwd(), "app/days");

function getNextSlug(): string {
  if (!fs.existsSync(daysDir)) {
    fs.mkdirSync(daysDir, { recursive: true });
    return "001";
  }

  const existing = fs
    .readdirSync(daysDir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && /^\d+$/.test(d.name))
    .map((d) => parseInt(d.name, 10))
    .sort((a, b) => a - b);

  const next = existing.length > 0 ? existing[existing.length - 1] + 1 : 1;
  return String(next).padStart(3, "0");
}

function getToday(): string {
  return new Date().toISOString().split("T")[0];
}

const title = process.argv[2] || "Untitled";
const slug = getNextSlug();
const dayDir = path.join(daysDir, slug);
const componentsDir = path.join(dayDir, "components");

fs.mkdirSync(dayDir, { recursive: true });
fs.mkdirSync(componentsDir, { recursive: true });

const meta = `import type { DayMeta } from "@/shared/lib/types";

const meta: DayMeta = {
  title: "${title}",
  description: "Description for ${title}.",
  date: "${getToday()}",
  tags: [],
};

export default meta;
`;

const page = `import DayLayout from "@/shared/components/DayLayout";
import meta from "./meta";

export default function Day${slug}() {
  return (
    <DayLayout meta={meta}>
      <div className="min-h-[calc(100vh-57px)] flex items-center justify-center bg-neutral-50 px-4">
        {/* Build your UI here */}
        <p className="text-neutral-400 text-sm">Day ${slug} — {meta.title}</p>
      </div>
    </DayLayout>
  );
}
`;

fs.writeFileSync(path.join(dayDir, "meta.ts"), meta);
fs.writeFileSync(path.join(dayDir, "page.tsx"), page);

console.log(`\n✓ Created Day ${slug}: "${title}"`);
console.log(`  app/days/${slug}/page.tsx`);
console.log(`  app/days/${slug}/meta.ts`);
console.log(`\n  Open app/days/${slug}/page.tsx and start building.\n`);
