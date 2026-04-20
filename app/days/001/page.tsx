"use client";

import { useState } from "react";
import DayLayout from "@/shared/components/DayLayout";
import meta from "./meta";

const requirements = [
  { id: "length", label: "At least 8 characters", test: (p: string) => p.length >= 8 },
  { id: "upper", label: "One uppercase letter", test: (p: string) => /[A-Z]/.test(p) },
  { id: "lower", label: "One lowercase letter", test: (p: string) => /[a-z]/.test(p) },
  { id: "number", label: "One number", test: (p: string) => /\d/.test(p) },
  { id: "special", label: "One special character", test: (p: string) => /[^A-Za-z0-9]/.test(p) },
];

const MailIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="3" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const PhoneIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.5 19.79 19.79 0 0 1 1.63 4.9 2 2 0 0 1 3.6 2.69h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 10.3a16 16 0 0 0 5.55 5.55l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21 18z" />
  </svg>
);

const LockIcon = ({ size = 15 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);

const EyeIcon = ({ off }: { off?: boolean }) =>
  off ? (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  ) : (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );

const CheckCircleIcon = () => (
  <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

const inputClass =
  "input-surface w-full rounded-full border border-transparent focus:border-green-500/50 dark:focus:border-green-400/35 px-4 pl-11 py-3.5 text-sm text-neutral-900 dark:text-[#f0fdf4] placeholder:text-neutral-400 dark:placeholder:text-neutral-600 focus:outline-none focus:ring-2 focus:ring-green-500/15 dark:focus:ring-green-400/12 transition-all duration-200";

export default function Day001() {
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [dodging, setDodging] = useState(false);
  const [dodgeDir, setDodgeDir] = useState<"left" | "right">("left");
  const [submitted, setSubmitted] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const passChecks = requirements.map((r) => ({ ...r, passed: r.test(password) }));
  const passedCount = passChecks.filter((r) => r.passed).length;
  const allPassMet = passedCount === requirements.length;
  const isValid = email.trim() !== "" && phone.trim() !== "" && allPassMet;

  const strengthPct = (passedCount / requirements.length) * 100;
  const strengthColor =
    passedCount <= 1 ? "#ef4444" : passedCount <= 3 ? "#f59e0b" : "#22c55e";
  const strengthLabel =
    passedCount === 0 ? "" : passedCount <= 1 ? "Weak" : passedCount <= 3 ? "Fair" : passedCount === 4 ? "Almost" : "Strong";

  const handleSubmitClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (isValid) return;
    e.preventDefault();
    if (dodging) return;
    setDodgeDir(Math.random() > 0.5 ? "right" : "left");
    setDodging(true);
    setTimeout(() => setDodging(false), 520);
  };

  if (submitted) {
    return (
      <DayLayout meta={meta}>
        <div className="min-h-[calc(100vh-57px)] flex items-center justify-center bg-[#f6faf6] dark:bg-[#090c09] px-4">
          <div className="flex flex-col items-center gap-5 text-center" style={{ animation: "fadeUp 0.5s ease forwards" }}>
            <div className="text-green-500 dark:text-green-400">
              <CheckCircleIcon />
            </div>
            <div>
              <h2 className="text-2xl font-black text-neutral-900 dark:text-white tracking-tight">
                Account created!
              </h2>
              <p className="text-neutral-500 dark:text-neutral-400 mt-1 text-sm">
                Welcome aboard. You&apos;re all set.
              </p>
            </div>
            <button
              onClick={() => {
                setSubmitted(false);
                setEmail("");
                setPhone("");
                setPassword("");
              }}
              className="mt-2 text-sm text-green-500 dark:text-green-400 font-semibold hover:brightness-110 transition-all underline-offset-4 hover:underline"
            >
              Back to form
            </button>
          </div>
        </div>
      </DayLayout>
    );
  }

  return (
    <DayLayout meta={meta}>
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes popIn {
          0%   { opacity: 0; transform: scale(0.8); }
          70%  { transform: scale(1.05); }
          100% { opacity: 1; transform: scale(1); }
        }
        @keyframes dodgeLeft {
          0%   { transform: translateX(0) rotate(0deg); }
          25%  { transform: translateX(-44px) rotate(-2deg); }
          55%  { transform: translateX(28px) rotate(1.5deg); }
          78%  { transform: translateX(-14px) rotate(-0.5deg); }
          100% { transform: translateX(0) rotate(0deg); }
        }
        @keyframes dodgeRight {
          0%   { transform: translateX(0) rotate(0deg); }
          25%  { transform: translateX(44px) rotate(2deg); }
          55%  { transform: translateX(-28px) rotate(-1.5deg); }
          78%  { transform: translateX(14px) rotate(0.5deg); }
          100% { transform: translateX(0) rotate(0deg); }
        }
        .form-card   { animation: fadeUp 0.5s ease forwards; }
        .req-item    { animation: popIn 0.25s ease forwards; }
        .dodge-left  { animation: dodgeLeft 0.52s cubic-bezier(0.36, 0.07, 0.19, 0.97); }
        .dodge-right { animation: dodgeRight 0.52s cubic-bezier(0.36, 0.07, 0.19, 0.97); }

        /* Autofill override — bg must match input surface exactly */
        input:-webkit-autofill,
        input:-webkit-autofill:hover,
        input:-webkit-autofill:focus,
        input:-webkit-autofill:active {
          -webkit-box-shadow: 0 0 0 1000px #eef2ee inset !important;
          -webkit-text-fill-color: #111827 !important;
          caret-color: #111827 !important;
        }
        .dark input:-webkit-autofill,
        .dark input:-webkit-autofill:hover,
        .dark input:-webkit-autofill:focus,
        .dark input:-webkit-autofill:active {
          -webkit-box-shadow: 0 0 0 1000px #111d13 inset !important;
          -webkit-text-fill-color: #f0fdf4 !important;
          caret-color: #f0fdf4 !important;
        }

        /* Page + card theming */
        .page-bg {
          background:
            radial-gradient(ellipse 100% 55% at 50% -10%, rgba(34,197,94,0.10) 0%, transparent 62%),
            #edf7ef;
        }
        .dark .page-bg {
          background:
            radial-gradient(ellipse 100% 55% at 50% -10%, rgba(34,197,94,0.13) 0%, transparent 62%),
            #060a06;
        }
        .surface-card {
          background: #ffffff;
          border: 1px solid rgba(0,0,0,0.07);
          box-shadow: 0 4px 6px rgba(0,0,0,0.04), 0 16px 48px rgba(0,0,0,0.07);
        }
        .dark .surface-card {
          background: #0c1a0e;
          border: 1px solid rgba(34,197,94,0.10);
          box-shadow: 0 0 0 1px rgba(34,197,94,0.06), 0 32px 80px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.035);
        }
        .input-surface {
          background: #eef2ee;
        }
        .dark .input-surface {
          background: rgba(255,255,255,0.055);
        }
        .headline-accent {
          background: linear-gradient(135deg, #16a34a 0%, #4ade80 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .dark .headline-accent {
          background: linear-gradient(135deg, #4ade80 0%, #86efac 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
      `}</style>

      <div className="page-bg min-h-[calc(100vh-57px)] flex items-center justify-center px-4 transition-all duration-500">
        <div className="w-full max-w-md">
          {/* Headline */}
          <div className="text-center mb-8">
            <h1 className="text-[2.75rem] leading-tight font-black tracking-tight text-neutral-900 dark:text-white">
              Create your{" "}
              <span className="headline-accent">account</span>
            </h1>
            <p className="mt-2.5 text-neutral-500 dark:text-neutral-400 text-[15px]">
              Join thousands building something great.
            </p>
          </div>

          {/* Card */}
          <div className="form-card surface-card rounded-3xl p-8">
            <form
              className="flex flex-col gap-5"
              autoComplete="off"
              onSubmit={(e) => {
                e.preventDefault();
                if (isValid) setSubmitted(true);
              }}
            >
              {/* Email */}
              <Field label="Email Address" htmlFor="email">
                <div className="relative group">
                  <IconSlot><MailIcon /></IconSlot>
                  <input
                    id="email"
                    type="text"
                    inputMode="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    autoComplete="new-password"
                    readOnly
                    onFocus={(e) => e.currentTarget.removeAttribute("readonly")}
                    className={inputClass}
                  />
                </div>
              </Field>

              {/* Phone */}
              <Field label="Phone Number" htmlFor="phone">
                <div className="relative group">
                  <IconSlot><PhoneIcon /></IconSlot>
                  <input
                    id="phone"
                    type="text"
                    inputMode="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 (555) 000-0000"
                    autoComplete="new-password"
                    readOnly
                    onFocus={(e) => e.currentTarget.removeAttribute("readonly")}
                    className={inputClass}
                  />
                </div>
              </Field>

              {/* Password */}
              <Field label="Password" htmlFor="password">
                <div className="relative group">
                  <IconSlot><LockIcon /></IconSlot>
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••"
                    autoComplete="new-password"
                    readOnly
                    onFocus={(e) => e.currentTarget.removeAttribute("readonly")}
                    className={`${inputClass} pr-12`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-300 transition-colors duration-150"
                  >
                    <EyeIcon off={showPassword} />
                  </button>
                </div>

                {/* Strength bar */}
                {password.length > 0 && (
                  <div className="mt-2 px-1">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs text-neutral-400 dark:text-neutral-500">Strength</span>
                      <span className="text-xs font-semibold" style={{ color: strengthColor }}>
                        {strengthLabel}
                      </span>
                    </div>
                    <div className="h-1 w-full bg-neutral-200 dark:bg-white/10 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500 ease-out"
                        style={{ width: `${strengthPct}%`, backgroundColor: strengthColor }}
                      />
                    </div>
                  </div>
                )}

                {/* Requirements checklist */}
                {password.length > 0 && (
                  <ul className="mt-3 flex flex-col gap-1.5 px-1">
                    {passChecks.map((r, i) => (
                      <li
                        key={r.id}
                        className="req-item flex items-center gap-2.5 text-xs"
                        style={{ animationDelay: `${i * 40}ms` }}
                      >
                        <span
                          className="flex-shrink-0 w-[18px] h-[18px] rounded-full flex items-center justify-center transition-all duration-300"
                          style={{
                            backgroundColor: r.passed ? `${strengthColor}22` : undefined,
                          }}
                        >
                          {r.passed ? (
                            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke={strengthColor} strokeWidth="3" strokeLinecap="round">
                              <path d="m20 6-11 11-5-5" />
                            </svg>
                          ) : (
                            <span className="w-1.5 h-1.5 rounded-full bg-neutral-300 dark:bg-neutral-600 block" />
                          )}
                        </span>
                        <span
                          className="transition-colors duration-200"
                          style={{ color: r.passed ? strengthColor : undefined }}
                        >
                          <span className={r.passed ? "font-medium" : "text-neutral-400 dark:text-neutral-600"}>
                            {r.label}
                          </span>
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </Field>

              {/* Submit — stays in flow, dodges on invalid click */}
              <div className="mt-1 overflow-hidden rounded-full">
                <button
                  type="submit"
                  onClick={handleSubmitClick}
                  onMouseDown={() => isValid && setIsPressed(true)}
                  onMouseUp={() => setIsPressed(false)}
                  onMouseLeave={() => setIsPressed(false)}
                  className={`w-full rounded-full py-4 text-sm font-bold flex items-center justify-center gap-2 transition-colors duration-300 cursor-pointer
                    ${isValid
                      ? "text-black"
                      : "bg-neutral-200 dark:bg-white/[0.06] text-neutral-400 dark:text-neutral-600"
                    }
                    ${dodging ? `dodge-${dodgeDir}` : ""}
                  `}
                  style={
                    isValid
                      ? {
                          backgroundColor: "#22c55e",
                          boxShadow: isPressed ? "none" : "0 6px 28px rgba(34,197,94,0.28)",
                          transform: isPressed ? "scale(0.97)" : "scale(1)",
                          transition: "transform 0.1s ease, box-shadow 0.2s ease, background-color 0.3s",
                        }
                      : undefined
                  }
                >
                  <LockIcon size={14} />
                  Create Account
                </button>
              </div>
            </form>

            <p className="text-center text-sm text-neutral-400 dark:text-neutral-500 mt-6">
              Already have an account?{" "}
              <a
                href="#"
                className="text-green-500 dark:text-green-400 font-semibold hover:brightness-110 transition-all"
              >
                Sign in
              </a>
            </p>
          </div>
        </div>
      </div>
    </DayLayout>
  );
}

function Field({ label, htmlFor, children }: { label: string; htmlFor: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={htmlFor} className="text-sm font-semibold text-neutral-700 dark:text-neutral-300">
        {label}
      </label>
      {children}
    </div>
  );
}

function IconSlot({ children }: { children: React.ReactNode }) {
  return (
    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 dark:text-neutral-500 pointer-events-none transition-colors duration-150 group-focus-within:text-green-500 dark:group-focus-within:text-green-400">
      {children}
    </span>
  );
}
