import Link from "next/link";
import type { DayMeta } from "@/shared/lib/types";
import ThemeToggle from "./ThemeToggle";

interface DayLayoutProps {
  meta: DayMeta;
  children: React.ReactNode;
}

export default function DayLayout({ meta, children }: DayLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-[#edf7ef] dark:bg-[#060a06] transition-colors duration-500">
      <header className="sticky top-0 z-50 bg-white/70 dark:bg-[#060a06]/80 backdrop-blur-xl border-b border-neutral-200/60 dark:border-white/[0.05] px-6 py-3.5 flex items-center justify-between transition-colors duration-500">
        <Link
          href="/"
          className="text-sm text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors duration-150 flex items-center gap-1.5 font-medium"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="m15 18-6-6 6-6" />
          </svg>
          Library
        </Link>

        <div className="text-center">
          <p className="text-[11px] text-neutral-400 dark:text-neutral-600 font-medium tracking-wide uppercase">{meta.date}</p>
          <h1 className="text-sm font-bold text-neutral-800 dark:text-neutral-200">{meta.title}</h1>
        </div>

        <ThemeToggle />
      </header>

      <main className="flex-1 w-full">{children}</main>
    </div>
  );
}
