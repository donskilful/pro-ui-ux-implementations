import Link from "next/link";
import type { DayMeta } from "@/shared/lib/types";

interface DayCardProps {
  meta: DayMeta & { slug: string };
}

export default function DayCard({ meta }: DayCardProps) {
  return (
    <Link
      href={`/days/${meta.slug}`}
      className="group block bg-white dark:bg-[#0c1a0e] border border-black/[0.07] dark:border-[rgba(34,197,94,0.09)] rounded-2xl overflow-hidden hover:border-black/[0.12] dark:hover:border-[rgba(34,197,94,0.18)] hover:shadow-xl hover:shadow-neutral-200/70 dark:hover:shadow-black/50 hover:-translate-y-0.5 transition-all duration-200"
    >
      <div className="aspect-video bg-gradient-to-br from-neutral-100 to-neutral-200/70 dark:from-white/[0.04] dark:to-white/[0.02] flex items-center justify-center text-neutral-300 dark:text-neutral-700 font-mono text-xs group-hover:from-neutral-200/80 dark:group-hover:from-white/[0.06] transition-all duration-200">
        <span className="text-2xl font-black tracking-tighter text-neutral-200 dark:text-white/10 select-none group-hover:text-neutral-300 dark:group-hover:text-white/20 transition-colors duration-200">
          {meta.slug}
        </span>
      </div>
      <div className="p-5">
        <p className="text-[11px] text-neutral-400 dark:text-neutral-600 font-medium tracking-wide uppercase mb-1">{meta.date}</p>
        <h2 className="font-bold text-neutral-800 dark:text-neutral-200 group-hover:text-neutral-900 dark:group-hover:text-white mb-1.5 transition-colors duration-150">
          {meta.title}
        </h2>
        <p className="text-sm text-neutral-500 dark:text-neutral-500 line-clamp-2 mb-4 leading-relaxed">{meta.description}</p>
        <div className="flex flex-wrap gap-1.5">
          {meta.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] bg-neutral-100 dark:bg-white/[0.06] text-neutral-500 dark:text-neutral-400 px-2.5 py-1 rounded-full font-medium"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
