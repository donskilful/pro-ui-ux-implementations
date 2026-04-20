import { getAllDays } from "@/shared/lib/days";
import DayCard from "@/shared/components/DayCard";
import ThemeToggle from "@/shared/components/ThemeToggle";

export default function LibraryPage() {
  const days = getAllDays();

  return (
    <div className="min-h-screen bg-[#edf7ef] dark:bg-[#060a06] transition-colors duration-500">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/70 dark:bg-[#060a06]/80 backdrop-blur-xl border-b border-neutral-200/60 dark:border-white/[0.05] transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-base font-black tracking-tight text-neutral-900 dark:text-white">
            Daily<span className="text-green-500 dark:text-green-400">UI</span>
          </h1>
          <ThemeToggle />
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-14">
        {/* Hero */}
        <div className="mb-12">
          <h2 className="text-5xl font-black tracking-tight text-neutral-900 dark:text-white mb-3 leading-[1.1]">
            UI Library
          </h2>
          <p className="text-neutral-500 dark:text-neutral-400 text-lg max-w-sm">
            A growing collection of daily UI work — one component at a time.
          </p>
        </div>

        {days.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 text-center">
            <div className="w-16 h-16 rounded-2xl bg-neutral-100 dark:bg-white/[0.05] flex items-center justify-center mb-5 text-neutral-300 dark:text-neutral-700">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </div>
            <p className="text-neutral-900 dark:text-white font-bold text-lg mb-1">Nothing here yet</p>
            <p className="text-neutral-400 dark:text-neutral-600 text-sm mb-5">
              Run the command below to create your first entry.
            </p>
            <code className="text-xs bg-neutral-100 dark:bg-white/[0.07] text-neutral-600 dark:text-neutral-400 px-4 py-2.5 rounded-xl font-mono border border-neutral-200 dark:border-white/[0.07]">
              pnpm new-day
            </code>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {days.map((day) => (
              <DayCard key={day.slug} meta={day} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
