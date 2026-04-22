"use client";

import { useEffect, useState } from "react";
import DayLayout from "@/shared/components/DayLayout";
import meta from "./meta";

// ─── Icons ────────────────────────────────────────────────────────────────────

function MountainMark({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <circle cx="18" cy="5.5" r="2" opacity="0.55" />
      <path d="M2.5 20 8 10l3.2 5.2L15 8.5 21.5 20z" />
    </svg>
  );
}

function ShieldIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function TrendIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 17l6-6 4 4 7-8" />
      <path d="M14 7h6v6" />
    </svg>
  );
}

function SunriseIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M17 18a5 5 0 0 0-10 0" />
      <line x1="12" y1="2" x2="12" y2="9" />
      <line x1="4.22" y1="10.22" x2="5.64" y2="11.64" />
      <line x1="1" y1="18" x2="3" y2="18" />
      <line x1="21" y1="18" x2="23" y2="18" />
      <line x1="18.36" y1="11.64" x2="19.78" y2="10.22" />
      <line x1="23" y1="22" x2="1" y2="22" />
      <polyline points="8 6 12 2 16 6" />
    </svg>
  );
}

function ArrowRight({ size = 12 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="m13 5 7 7-7 7" />
    </svg>
  );
}

function PlayIcon({ size = 11 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M5 3v18l15-9z" />
    </svg>
  );
}

function StarIcon({ size = 11 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z" />
    </svg>
  );
}

function AppleIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.05 12.03c-.01-2.1 1.72-3.11 1.8-3.16-1-1.47-2.53-1.67-3.07-1.69-1.29-.13-2.54.77-3.2.77-.67 0-1.68-.76-2.77-.73-1.42.02-2.74.83-3.47 2.1-1.49 2.58-.38 6.4 1.07 8.5.7 1.03 1.54 2.18 2.64 2.14 1.07-.04 1.47-.69 2.76-.69 1.29 0 1.65.69 2.77.67 1.14-.02 1.87-1.04 2.57-2.08.81-1.19 1.14-2.35 1.16-2.41-.03-.01-2.22-.85-2.25-3.38zM14.94 5.91c.58-.71.97-1.7.86-2.68-.83.03-1.84.55-2.44 1.26-.54.62-1.01 1.62-.88 2.58.93.07 1.87-.47 2.46-1.16z" />
    </svg>
  );
}

function QuoteIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
      <path d="M4.58 17.08c0-3.5 2-5.5 5-6v-3c-4 .5-7 3.5-7 7.5V21h5v-6zm9 0c0-3.5 2-5.5 5-6v-3c-4 .5-7 3.5-7 7.5V21h5v-6h-3z" />
    </svg>
  );
}

// ─── Hero session card ────────────────────────────────────────────────────────

const BARS = [
  0.35, 0.55, 0.72, 0.88, 1, 0.92, 0.78, 0.65, 0.82, 0.95, 1, 0.88, 0.72, 0.58,
  0.78, 0.92, 1, 0.84, 0.68, 0.55,
];

function HeroSessionCard() {
  const [seconds, setSeconds] = useState(5056); // 01:24:16
  useEffect(() => {
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, []);

  const h = String(Math.floor(seconds / 3600)).padStart(2, "0");
  const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
  const s = String(seconds % 60).padStart(2, "0");

  return (
    <div className="session-card relative w-full rounded-[22px] p-5 overflow-hidden">
      <div className="session-glow" />

      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="relative flex w-2 h-2">
            <span className="absolute inset-0 rounded-full bg-red-500 animate-ping opacity-70" />
            <span className="relative block rounded-full w-2 h-2 bg-red-500" />
          </span>
          <span className="text-[10px] font-bold text-white/70 tracking-[0.16em] uppercase">
            Live · Deep Work
          </span>
        </div>
        <span className="text-[10px] text-white/30 tracking-widest uppercase font-semibold">
          Session 04
        </span>
      </div>

      <div className="relative z-10 mt-7 text-center">
        <p className="font-mono text-[46px] font-black text-white tracking-tight leading-none tabular-nums">
          {h}
          <span className="text-amber-400/45">:</span>
          {m}
          <span className="text-amber-400/45">:</span>
          {s}
        </p>
        <p className="text-[10px] text-white/35 mt-3 tracking-[0.14em] uppercase font-bold">
          Uninterrupted
        </p>
      </div>

      <div className="relative z-10 mt-5 flex items-end justify-center gap-[3px] h-9">
        {BARS.map((hh, i) => (
          <span
            key={i}
            className="w-[3px] rounded-full"
            style={{
              height: `${hh * 100}%`,
              background: "linear-gradient(to top, rgba(245,158,11,0.35), #fbbf24)",
              animation: `barPulse 2.4s ease-in-out ${i * 110}ms infinite alternate`,
              transformOrigin: "bottom",
            }}
          />
        ))}
      </div>

      <div className="relative z-10 mt-5 pt-4 border-t border-white/[0.06] grid grid-cols-3">
        <Stat label="Streak" value="37" unit="d" />
        <Stat label="This week" value="18" unit="h" />
        <Stat label="Peak" value="9" unit="am" />
      </div>
    </div>
  );
}

function Stat({
  label,
  value,
  unit,
}: {
  label: string;
  value: string;
  unit: string;
}) {
  return (
    <div>
      <p className="text-[9px] text-white/30 uppercase tracking-widest font-bold">
        {label}
      </p>
      <p className="text-[15px] font-black text-white mt-1 tracking-tight">
        {value}
        <span className="text-[10px] text-white/40 font-bold ml-0.5">
          {unit}
        </span>
      </p>
    </div>
  );
}

// ─── Feature card ─────────────────────────────────────────────────────────────

function Feature({
  icon,
  title,
  body,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
}) {
  return (
    <div className="feature-card rounded-2xl p-4 flex gap-3.5 items-start">
      <div className="feature-icon w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0">
        {icon}
      </div>
      <div className="pt-0.5">
        <p className="text-[13.5px] font-bold text-neutral-900 dark:text-white tracking-tight">
          {title}
        </p>
        <p className="text-[12px] text-neutral-500 dark:text-white/48 leading-relaxed mt-1">
          {body}
        </p>
      </div>
    </div>
  );
}

// ─── Main ─────────────────────────────────────────────────────────────────────

export default function Day003() {
  return (
    <DayLayout meta={meta}>
      <style>{CSS}</style>

      <div className="page-bg min-h-[calc(100vh-57px)] flex items-center justify-center px-4 py-8">
        <div className="phone-shell animate-fade-up">
          <div className="phone-screen">
            {/* Dynamic island */}
            <div className="flex-none h-[50px] flex items-center justify-center">
              <div className="dynamic-island" />
            </div>

            {/* Scrollable body */}
            <div className="flex-1 overflow-y-auto no-scrollbar">
              {/* Nav */}
              <nav className="nav-bar sticky top-0 z-20 px-5 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="brand-mark w-7 h-7 rounded-lg flex items-center justify-center">
                    <MountainMark size={14} />
                  </div>
                  <span className="text-[14px] font-black text-neutral-900 dark:text-white tracking-tight">
                    altitude
                  </span>
                </div>
                <button
                  type="button"
                  className="nav-cta px-3.5 py-1.5 rounded-full text-[11.5px] font-bold flex items-center gap-1 transition-all duration-150"
                >
                  Get app <ArrowRight size={10} />
                </button>
              </nav>

              {/* Hero */}
              <section className="px-5 pt-8 pb-6">
                <div className="inline-flex items-center gap-1.5 hero-chip px-2.5 py-1 rounded-full mb-4">
                  <span className="relative flex w-1.5 h-1.5">
                    <span className="absolute inset-0 rounded-full bg-amber-500 animate-ping opacity-60" />
                    <span className="relative block rounded-full w-1.5 h-1.5 bg-amber-500" />
                  </span>
                  <span className="text-[10px] font-bold text-amber-800 dark:text-amber-300 tracking-[0.14em] uppercase">
                    v2.0 · Out now
                  </span>
                </div>

                <h1 className="text-[34px] leading-[1.04] font-black tracking-tight text-neutral-900 dark:text-white">
                  Work at
                  <br />
                  <span className="hero-accent">altitude.</span>
                </h1>

                <p className="mt-3.5 text-[14px] text-neutral-600 dark:text-white/55 leading-relaxed">
                  A silent focus timer. No pings, no apps, no noise — only the
                  hours that actually matter.
                </p>

                <div className="mt-6 flex flex-col gap-2.5">
                  <button
                    type="button"
                    className="cta-primary rounded-full py-3.5 px-5 flex items-center justify-center gap-2 text-[14px] font-bold"
                  >
                    <AppleIcon size={15} /> Download for iOS
                  </button>
                  <button
                    type="button"
                    className="cta-secondary rounded-full py-3 px-5 flex items-center justify-center gap-1.5 text-[12.5px] font-semibold"
                  >
                    <PlayIcon size={10} /> Watch the 40s demo
                  </button>
                </div>
              </section>

              {/* Hero visual */}
              <section className="px-5 pb-8">
                <HeroSessionCard />
              </section>

              {/* Social proof */}
              <section className="px-5 pb-10">
                <div className="proof-strip grid grid-cols-3 rounded-2xl py-3.5 px-4 items-center">
                  <div>
                    <div className="flex gap-0.5 text-amber-500">
                      <StarIcon />
                      <StarIcon />
                      <StarIcon />
                      <StarIcon />
                      <StarIcon />
                    </div>
                    <p className="text-[10px] text-neutral-400 dark:text-white/35 mt-1.5 font-semibold">
                      4.9 · App Store
                    </p>
                  </div>
                  <div className="text-center border-l border-r border-black/[0.06] dark:border-white/[0.06]">
                    <p className="text-[15px] font-black text-neutral-900 dark:text-white tracking-tight">
                      12k+
                    </p>
                    <p className="text-[10px] text-neutral-400 dark:text-white/35 mt-0.5 font-semibold">
                      focusing daily
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[15px] font-black text-neutral-900 dark:text-white tracking-tight">
                      2.3M
                    </p>
                    <p className="text-[10px] text-neutral-400 dark:text-white/35 mt-0.5 font-semibold">
                      hours protected
                    </p>
                  </div>
                </div>
              </section>

              {/* Features */}
              <section className="px-5 pb-10">
                <p className="section-kicker">What&apos;s different</p>
                <h2 className="text-[24px] font-black text-neutral-900 dark:text-white tracking-tight leading-[1.1] mt-1.5 mb-4">
                  Built for real focus,
                  <br />
                  not the vibe of it.
                </h2>

                <div className="flex flex-col gap-2.5">
                  <Feature
                    icon={<ShieldIcon />}
                    title="Silent by default"
                    body="Notifications muted. Distracting apps blocked. Every session ends in complete quiet."
                  />
                  <Feature
                    icon={<TrendIcon />}
                    title="Only deep hours count"
                    body="Interrupted sessions don't. What you track is what you meant to work on — nothing else."
                  />
                  <Feature
                    icon={<SunriseIcon />}
                    title="Guards your peak"
                    body="Your first 90 minutes become untouchable. The app says no so you don't have to."
                  />
                </div>
              </section>

              {/* Testimonial */}
              <section className="px-5 pb-10">
                <div className="testimonial rounded-2xl p-5">
                  <div className="text-amber-500/85 mb-3">
                    <QuoteIcon />
                  </div>
                  <p className="text-[14.5px] text-neutral-800 dark:text-white/85 leading-snug font-semibold tracking-tight">
                    I&apos;ve tried every focus app. This is the first one that
                    actually shuts up and lets me work.
                  </p>
                  <div className="flex items-center gap-3 mt-4">
                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center text-[11px] font-black text-white flex-shrink-0"
                      style={{
                        background:
                          "linear-gradient(135deg, #fbbf24, #f97316)",
                        boxShadow:
                          "inset 0 1px 0 rgba(255,255,255,0.35), 0 2px 8px rgba(249,115,22,0.3)",
                      }}
                    >
                      RK
                    </div>
                    <div>
                      <p className="text-[12px] font-bold text-neutral-900 dark:text-white">
                        Rosa Kay
                      </p>
                      <p className="text-[10.5px] text-neutral-400 dark:text-white/40">
                        Product Designer · Linear
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Final CTA */}
              <section className="px-5 pb-10">
                <div className="final-cta rounded-3xl p-6 text-center relative overflow-hidden">
                  <div className="final-cta-glow" />
                  <div className="relative z-10">
                    <h3 className="text-[22px] font-black text-neutral-900 dark:text-white tracking-tight">
                      Ready to <span className="hero-accent">rise</span>?
                    </h3>
                    <p className="text-[12px] text-neutral-500 dark:text-white/48 mt-2 mb-5">
                      Free 14 days. No card, no catches.
                    </p>
                    <button
                      type="button"
                      className="cta-primary w-full rounded-full py-3.5 flex items-center justify-center gap-2 text-[14px] font-bold"
                    >
                      <AppleIcon size={15} /> Start focusing
                    </button>
                  </div>
                </div>
              </section>

              {/* Footer */}
              <footer className="px-5 pb-6 flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-neutral-400 dark:text-white/30">
                  <MountainMark size={11} />
                  <span className="text-[9.5px] font-bold tracking-[0.16em] uppercase">
                    © altitude 2026
                  </span>
                </div>
                <div className="flex gap-4 text-[10px] text-neutral-400 dark:text-white/30 font-semibold">
                  <a
                    href="#"
                    className="hover:text-neutral-700 dark:hover:text-white/70 transition-colors"
                  >
                    Privacy
                  </a>
                  <a
                    href="#"
                    className="hover:text-neutral-700 dark:hover:text-white/70 transition-colors"
                  >
                    Terms
                  </a>
                </div>
              </footer>
            </div>

            {/* Home indicator */}
            <div className="flex-none h-8 flex items-center justify-center">
              <div className="home-bar" />
            </div>
          </div>
        </div>
      </div>
    </DayLayout>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const CSS = `
  /* Page wallpaper */
  .page-bg {
    background:
      radial-gradient(ellipse 100% 55% at 50% -8%, rgba(245,158,11,0.12) 0%, transparent 62%),
      #fdf7ec;
  }
  .dark .page-bg {
    background:
      radial-gradient(ellipse 100% 55% at 50% -8%, rgba(245,158,11,0.14) 0%, transparent 62%),
      #0a0705;
  }

  /* Phone shell */
  .phone-shell {
    width: 375px;
    height: 790px;
    border-radius: 46px;
    border: 8px solid #1a140c;
    box-shadow:
      0 0 0 1px rgba(255,255,255,0.06),
      0 2px 6px rgba(0,0,0,0.28),
      0 40px 100px rgba(0,0,0,0.52);
    overflow: hidden;
    flex-shrink: 0;
  }
  .phone-screen {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    background: #fdf7ec;
  }
  .dark .phone-screen { background: #0a0705; }

  /* Dynamic island + home bar */
  .dynamic-island {
    width: 118px;
    height: 34px;
    border-radius: 17px;
    background: #000;
    box-shadow: inset 0 0 0 1px rgba(255,255,255,0.08);
  }
  .home-bar {
    width: 118px;
    height: 5px;
    border-radius: 3px;
    background: rgba(0,0,0,0.18);
  }
  .dark .home-bar { background: rgba(255,255,255,0.18); }

  /* Nav */
  .nav-bar {
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    background: rgba(253,247,236,0.92);
    border-bottom: 1px solid rgba(0,0,0,0.05);
  }
  .dark .nav-bar {
    background: rgba(10,7,5,0.92);
    border-bottom: 1px solid rgba(255,255,255,0.05);
  }
  .brand-mark {
    background: linear-gradient(135deg, #fbbf24, #f59e0b);
    color: #1a0f00;
    box-shadow: 0 2px 8px rgba(245,158,11,0.3), inset 0 1px 0 rgba(255,255,255,0.4);
  }
  .nav-cta {
    background: #14110a;
    color: #fbbf24;
  }
  .dark .nav-cta {
    background: #fbbf24;
    color: #14110a;
  }
  .nav-cta:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(251,191,36,0.25);
  }

  /* Hero */
  .hero-chip {
    background: rgba(245,158,11,0.1);
    border: 1px solid rgba(245,158,11,0.22);
  }
  .dark .hero-chip {
    background: rgba(245,158,11,0.09);
    border: 1px solid rgba(245,158,11,0.2);
  }
  .hero-accent {
    background: linear-gradient(135deg, #f59e0b 0%, #fbbf24 50%, #f97316 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  /* CTAs */
  .cta-primary {
    background: linear-gradient(180deg, #fbbf24 0%, #f59e0b 100%);
    color: #14110a;
    box-shadow:
      0 1px 0 rgba(255,255,255,0.35) inset,
      0 8px 24px rgba(245,158,11,0.35);
    transition: transform 0.15s ease, box-shadow 0.15s ease;
  }
  .cta-primary:hover {
    box-shadow:
      0 1px 0 rgba(255,255,255,0.35) inset,
      0 12px 32px rgba(245,158,11,0.45);
  }
  .cta-primary:active { transform: scale(0.985); }
  .cta-secondary {
    background: transparent;
    color: #57411b;
    border: 1px solid rgba(0,0,0,0.08);
    transition: background 0.15s;
  }
  .dark .cta-secondary {
    color: #fbbf24;
    border: 1px solid rgba(251,191,36,0.2);
  }
  .cta-secondary:hover { background: rgba(0,0,0,0.03); }
  .dark .cta-secondary:hover { background: rgba(251,191,36,0.05); }

  /* Session card */
  .session-card {
    background: linear-gradient(160deg, #1e1810 0%, #171108 50%, #231806 100%);
    border: 1px solid rgba(245,158,11,0.14);
    box-shadow:
      0 1px 0 rgba(255,255,255,0.04) inset,
      0 24px 60px rgba(0,0,0,0.4),
      0 4px 12px rgba(0,0,0,0.2);
  }
  .session-glow {
    position: absolute;
    top: -30%;
    left: 50%;
    transform: translateX(-50%);
    width: 150%;
    height: 90%;
    background: radial-gradient(ellipse at center, rgba(245,158,11,0.22) 0%, transparent 60%);
    pointer-events: none;
    z-index: 0;
  }

  /* Proof strip */
  .proof-strip {
    background: rgba(0,0,0,0.02);
    border: 1px solid rgba(0,0,0,0.05);
  }
  .dark .proof-strip {
    background: rgba(255,255,255,0.025);
    border: 1px solid rgba(255,255,255,0.05);
  }

  /* Section label */
  .section-kicker {
    font-size: 10.5px;
    font-weight: 800;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: #b45309;
  }
  .dark .section-kicker { color: #fbbf24; }

  /* Feature cards */
  .feature-card {
    background: #ffffff;
    border: 1px solid rgba(0,0,0,0.05);
    transition: transform 0.2s, border-color 0.2s;
  }
  .feature-card:hover {
    transform: translateY(-1px);
    border-color: rgba(245,158,11,0.22);
  }
  .dark .feature-card {
    background: rgba(255,255,255,0.03);
    border: 1px solid rgba(255,255,255,0.05);
  }
  .dark .feature-card:hover { border-color: rgba(245,158,11,0.25); }
  .feature-icon {
    background: rgba(245,158,11,0.12);
    color: #b45309;
  }
  .dark .feature-icon {
    background: rgba(245,158,11,0.12);
    color: #fbbf24;
  }

  /* Testimonial */
  .testimonial {
    background: linear-gradient(155deg, rgba(245,158,11,0.05) 0%, rgba(249,115,22,0.02) 100%);
    border: 1px solid rgba(245,158,11,0.14);
  }
  .dark .testimonial {
    background: linear-gradient(155deg, rgba(245,158,11,0.06) 0%, rgba(249,115,22,0.02) 100%);
    border: 1px solid rgba(245,158,11,0.16);
  }

  /* Final CTA */
  .final-cta {
    background: #fff;
    border: 1px solid rgba(245,158,11,0.15);
    box-shadow: 0 4px 24px rgba(245,158,11,0.08);
  }
  .dark .final-cta {
    background: #100b05;
    border: 1px solid rgba(245,158,11,0.18);
  }
  .final-cta-glow {
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse 80% 60% at 50% 0%, rgba(245,158,11,0.14), transparent 65%);
    pointer-events: none;
  }

  /* Utilities */
  .no-scrollbar { scrollbar-width: none; }
  .no-scrollbar::-webkit-scrollbar { display: none; }

  /* Animations */
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(18px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  .animate-fade-up { animation: fadeUp 0.55s ease forwards; }

  @keyframes barPulse {
    0%   { transform: scaleY(0.55); opacity: 0.75; }
    100% { transform: scaleY(1);    opacity: 1; }
  }
`;
