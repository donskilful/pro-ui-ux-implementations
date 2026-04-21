"use client";

import { useState } from "react";
import DayLayout from "@/shared/components/DayLayout";
import meta from "./meta";

// ─── Types ────────────────────────────────────────────────────────────────────
type Network = "visa" | "mastercard" | "amex" | "unknown";

// ─── Utils ────────────────────────────────────────────────────────────────────
function detectNetwork(raw: string): Network {
  const n = raw.replace(/\D/g, "");
  if (!n) return "unknown";
  if (/^4/.test(n)) return "visa";
  if (/^(5[1-5]|2[2-7]\d\d)/.test(n)) return "mastercard";
  if (/^3[47]/.test(n)) return "amex";
  return "unknown";
}

function formatCardInput(raw: string, network: Network): string {
  const digits = raw.replace(/\D/g, "").slice(0, network === "amex" ? 15 : 16);
  if (network === "amex") {
    const p = [digits.slice(0, 4), digits.slice(4, 10), digits.slice(10, 15)];
    return p.filter(Boolean).join(" ");
  }
  return digits.replace(/(.{4})/g, "$1 ").trimEnd();
}

function cardGroups(raw: string, network: Network): string[] {
  const digits = raw.replace(/\D/g, "");
  const max = network === "amex" ? 15 : 16;
  const padded = digits.slice(0, max).padEnd(max, "•");
  if (network === "amex") return [padded.slice(0, 4), padded.slice(4, 10), padded.slice(10)];
  return [padded.slice(0, 4), padded.slice(4, 8), padded.slice(8, 12), padded.slice(12)];
}

function formatExpiry(raw: string): string {
  const d = raw.replace(/\D/g, "").slice(0, 4);
  if (d.length >= 3) return `${d.slice(0, 2)}/${d.slice(2)}`;
  return d;
}

// ─── SVG assets ───────────────────────────────────────────────────────────────
function ChipSVG() {
  return (
    <svg width="42" height="32" viewBox="0 0 42 32" fill="none">
      <rect x="1" y="1" width="40" height="30" rx="5" fill="#D4AF37" stroke="#C09820" strokeWidth="0.75" />
      <rect x="14" y="1" width="14" height="30" fill="rgba(0,0,0,0.12)" />
      <rect x="1" y="10" width="40" height="12" fill="rgba(0,0,0,0.12)" />
      <rect x="8" y="8" width="26" height="16" rx="2" fill="none" stroke="#C09820" strokeWidth="0.6" />
      <line x1="14" y1="1" x2="14" y2="31" stroke="#C09820" strokeWidth="0.5" opacity="0.7" />
      <line x1="28" y1="1" x2="28" y2="31" stroke="#C09820" strokeWidth="0.5" opacity="0.7" />
      <line x1="1" y1="10" x2="41" y2="10" stroke="#C09820" strokeWidth="0.5" opacity="0.7" />
      <line x1="1" y1="22" x2="41" y2="22" stroke="#C09820" strokeWidth="0.5" opacity="0.7" />
    </svg>
  );
}

function VisaSVG({ color = "white" }: { color?: string }) {
  return (
    <svg width="50" height="16" viewBox="0 0 50 16">
      <text x="0" y="13" fontFamily="'Arial Black', Arial, sans-serif" fontWeight="900" fontSize="18" fill={color} letterSpacing="0.5">
        VISA
      </text>
    </svg>
  );
}

function MastercardSVG({ size = 38 }: { size?: number }) {
  return (
    <svg width={size} height={(size / 38) * 24} viewBox="0 0 38 24">
      <circle cx="14" cy="12" r="12" fill="#EB001B" />
      <circle cx="24" cy="12" r="12" fill="#F79E1B" />
      <path d="M19 22.4a12 12 0 0 1 0-20.8A12 12 0 0 1 19 22.4z" fill="#FF5F00" />
    </svg>
  );
}

function AmexSVG({ color = "white" }: { color?: string }) {
  return (
    <svg width="52" height="14" viewBox="0 0 52 14">
      <text x="0" y="12" fontFamily="'Arial Black', Arial, sans-serif" fontWeight="900" fontSize="14" fill={color} letterSpacing="2">
        AMEX
      </text>
    </svg>
  );
}

// ─── Card preview ─────────────────────────────────────────────────────────────
function CardPreview({
  number, name, expiry, cvv, cvvFocused, network,
}: {
  number: string; name: string; expiry: string; cvv: string;
  cvvFocused: boolean; network: Network;
}) {
  const groups = cardGroups(number, network);
  const displayName = name.trim() || "FULL NAME";
  const displayExpiry = expiry || "MM/YY";

  return (
    <div className="card-scene">
      <div className={`card3d${cvvFocused ? " flipped" : ""}`}>
        {/* ── Front ── */}
        <div className="card-face card-front">
          <div className="card-shine" />
          <div className="flex items-start justify-between">
            <ChipSVG />
            <div className="pt-1">
              {network === "visa"       && <VisaSVG />}
              {network === "mastercard" && <MastercardSVG />}
              {network === "amex"       && <AmexSVG />}
              {network === "unknown"    && (
                <svg width="34" height="22" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" strokeLinecap="round">
                  <rect x="1" y="4" width="22" height="16" rx="3" /><line x1="1" y1="10" x2="23" y2="10" />
                </svg>
              )}
            </div>
          </div>

          <div className="flex gap-3 mt-5">
            {groups.map((g, i) => (
              <span key={i} className="font-mono font-semibold text-white tracking-[0.14em] text-[16px]">
                {g}
              </span>
            ))}
          </div>

          <div className="flex items-end justify-between mt-5">
            <div>
              <p className="text-[8px] text-white/38 uppercase tracking-[0.13em] mb-0.5">Card Holder</p>
              <p className="text-[12px] font-bold text-white tracking-wide uppercase truncate max-w-[170px]">{displayName}</p>
            </div>
            <div className="text-right">
              <p className="text-[8px] text-white/38 uppercase tracking-[0.13em] mb-0.5">Expires</p>
              <p className="text-[12px] font-bold text-white tracking-wide">{displayExpiry}</p>
            </div>
          </div>
        </div>

        {/* ── Back ── */}
        <div className="card-face card-back">
          <div className="card-stripe" />

          <div className="mt-4 mx-0">
            <div className="h-9 rounded-sm flex items-stretch overflow-hidden" style={{ background: "white" }}>
              <div className="flex flex-1 h-full">
                {Array.from({ length: 28 }).map((_, i) => (
                  <div key={i} className="flex-1" style={{ backgroundColor: `hsl(${i * 13},52%,${i % 2 === 0 ? 80 : 64}%)` }} />
                ))}
              </div>
              <div className="w-[62px] bg-white flex items-center justify-center flex-shrink-0 border-l border-neutral-200">
                <p className="font-mono font-bold text-neutral-800 text-[13px] tracking-[0.18em]">
                  {cvv || "•••"}
                </p>
              </div>
            </div>
            <p className="text-[7.5px] text-white/30 mt-1.5 uppercase tracking-[0.12em]">
              Authorized Signature — Not Valid Unless Signed
            </p>
          </div>

          <div className="absolute bottom-[18px] left-[22px] right-[22px] flex justify-between items-end">
            <p className="text-[8px] text-white/28 tracking-widest uppercase">CVV</p>
            <div>
              {network === "visa"       && <VisaSVG color="rgba(255,255,255,0.5)" />}
              {network === "mastercard" && <div className="opacity-50"><MastercardSVG size={28} /></div>}
              {network === "amex"       && <AmexSVG color="rgba(255,255,255,0.5)" />}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Success view ─────────────────────────────────────────────────────────────
function SuccessView({ onReset }: { onReset: () => void }) {
  const [txnId] = useState(() => Math.random().toString(36).slice(2, 10).toUpperCase());

  return (
    <div className="flex flex-col items-center pt-14 pb-10 px-7 gap-7 animate-fade-up">
      <div className="relative flex items-center justify-center">
        <div className="absolute w-28 h-28 rounded-full bg-violet-500/10 animate-ping" style={{ animationDuration: "1.6s" }} />
        <div className="w-[84px] h-[84px] rounded-full flex items-center justify-center" style={{ background: "rgba(139,92,246,0.12)", border: "1.5px solid rgba(139,92,246,0.25)" }}>
          <svg width="38" height="38" viewBox="0 0 38 38" fill="none">
            <path d="m10 19 7 7 11-14" stroke="#8b5cf6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>

      <div className="text-center">
        <h2 className="text-[22px] font-black text-neutral-900 dark:text-white tracking-tight">Payment Successful</h2>
        <p className="text-[13px] text-neutral-500 dark:text-white/38 mt-1.5">Your Pro Plan is now active.</p>
      </div>

      <div className="order-card w-full rounded-2xl px-5 py-4 flex justify-between items-center">
        <div>
          <p className="text-[11px] text-neutral-400 dark:text-white/35">Amount charged</p>
          <p className="text-[22px] font-black text-neutral-900 dark:text-white mt-0.5 tracking-tight">$149<span className="text-sm font-semibold text-neutral-500 dark:text-white/45">.99</span></p>
        </div>
        <div className="text-right">
          <p className="text-[11px] text-neutral-400 dark:text-white/35">Transaction ID</p>
          <p className="text-[11px] font-mono text-neutral-600 dark:text-white/55 mt-0.5 tracking-wide">TXN·{txnId}</p>
        </div>
      </div>

      <div className="w-full order-card rounded-2xl px-5 py-3.5 flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-violet-500/12 flex items-center justify-center flex-shrink-0">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" strokeWidth="2" strokeLinecap="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>
        </div>
        <p className="text-[12px] text-neutral-600 dark:text-white/50 leading-snug">
          A receipt has been sent to your email address.
        </p>
      </div>

      <button
        onClick={onReset}
        className="mt-1 text-[13px] font-semibold text-violet-600 dark:text-violet-400 hover:brightness-110 transition-all underline-offset-4 hover:underline"
      >
        ← Back to checkout
      </button>
    </div>
  );
}

// ─── FormField ────────────────────────────────────────────────────────────────
function FormField({ label, htmlFor, children }: { label: string; htmlFor: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={htmlFor} className="text-[11.5px] font-semibold text-neutral-500 dark:text-white/40 pl-1 tracking-wide uppercase">
        {label}
      </label>
      {children}
    </div>
  );
}

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function Day002() {
  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [cvvFocused, setCvvFocused] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);

  const network = detectNetwork(cardNumber);
  const digits = cardNumber.replace(/\D/g, "");
  const cvvMax = network === "amex" ? 4 : 3;

  const isValid =
    digits.length === (network === "amex" ? 15 : 16) &&
    cardName.trim().length >= 2 &&
    expiry.replace(/\D/g, "").length === 4 &&
    cvv.length === cvvMax;

  const handlePay = () => {
    if (!isValid || processing) return;
    setProcessing(true);
    setTimeout(() => { setProcessing(false); setSuccess(true); }, 2200);
  };

  const handleReset = () => {
    setSuccess(false);
    setCardNumber(""); setCardName(""); setExpiry(""); setCvv("");
  };

  return (
    <DayLayout meta={meta}>
      <style>{CSS}</style>

      <div className="page-bg min-h-[calc(100vh-57px)] flex items-center justify-center px-4 py-8">
        <div className="phone-shell animate-fade-up">
          <div className="phone-screen">

            {/* Status bar */}
            <div className="flex-none h-[50px] flex items-center justify-center">
              <div className="dynamic-island" />
            </div>

            {/* Scrollable body */}
            <div className="flex-1 overflow-y-auto no-scrollbar">

              {/* App header */}
              <div className="app-header sticky top-0 z-10 px-5 py-[11px] flex items-center justify-between">
                <button className="header-btn w-9 h-9 rounded-full flex items-center justify-center">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </button>
                <div className="text-center">
                  <p className="text-[9px] uppercase tracking-[0.2em] text-neutral-400 dark:text-white/30 font-medium">Payment</p>
                  <p className="text-[13.5px] font-bold text-neutral-800 dark:text-white/88">Secure Checkout</p>
                </div>
                <div className="header-btn w-9 h-9 rounded-full flex items-center justify-center">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </div>
              </div>

              {success ? (
                <SuccessView onReset={handleReset} />
              ) : (
                <div className="px-4 pb-6 pt-4 flex flex-col gap-4">

                  {/* Order summary */}
                  <div className="order-card rounded-2xl p-3.5 flex items-center gap-3">
                    <div className="order-icon w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" strokeWidth="2" strokeLinecap="round">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                      </svg>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[13px] font-semibold text-neutral-800 dark:text-white/88">Annual Pro Plan</p>
                      <p className="text-[11px] text-neutral-400 dark:text-white/33 mt-0.5">Billed yearly · Renews Apr 2027</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="text-[15px] font-black text-neutral-900 dark:text-white">
                        $149<span className="text-[11px] font-semibold text-neutral-500 dark:text-white/42">.99</span>
                      </p>
                    </div>
                  </div>

                  {/* 3D card */}
                  <CardPreview
                    number={cardNumber} name={cardName} expiry={expiry}
                    cvv={cvv} cvvFocused={cvvFocused} network={network}
                  />

                  {/* Form */}
                  <div className="flex flex-col gap-3.5">
                    <FormField label="Card Number" htmlFor="cc-num">
                      <div className="relative input-wrap">
                        <span className="input-icon">
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                            <rect x="1" y="4" width="22" height="16" rx="3" /><line x1="1" y1="10" x2="23" y2="10" />
                          </svg>
                        </span>
                        <input
                          id="cc-num"
                          type="text"
                          inputMode="numeric"
                          value={cardNumber}
                          onChange={(e) => {
                            const net = detectNetwork(e.target.value);
                            setCardNumber(formatCardInput(e.target.value, net));
                          }}
                          placeholder="1234  5678  9012  3456"
                          autoComplete="cc-number"
                          className="checkout-input pr-12"
                        />
                        {network !== "unknown" && (
                          <span className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                            {network === "visa"       && <VisaSVG color="#7c3aed" />}
                            {network === "mastercard" && <MastercardSVG size={26} />}
                            {network === "amex"       && <AmexSVG color="#7c3aed" />}
                          </span>
                        )}
                      </div>
                    </FormField>

                    <FormField label="Cardholder Name" htmlFor="cc-name">
                      <div className="relative input-wrap">
                        <span className="input-icon">
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
                          </svg>
                        </span>
                        <input
                          id="cc-name"
                          type="text"
                          value={cardName}
                          onChange={(e) => setCardName(e.target.value.toUpperCase())}
                          placeholder="FULL NAME"
                          autoComplete="cc-name"
                          className="checkout-input uppercase tracking-wide"
                        />
                      </div>
                    </FormField>

                    <div className="grid grid-cols-2 gap-3">
                      <FormField label="Expiry" htmlFor="cc-exp">
                        <div className="relative input-wrap">
                          <span className="input-icon">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                              <rect x="3" y="4" width="18" height="18" rx="2" />
                              <line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" />
                              <line x1="3" y1="10" x2="21" y2="10" />
                            </svg>
                          </span>
                          <input
                            id="cc-exp"
                            type="text"
                            inputMode="numeric"
                            value={expiry}
                            onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                            placeholder="MM/YY"
                            autoComplete="cc-exp"
                            className="checkout-input"
                          />
                        </div>
                      </FormField>

                      <FormField label={network === "amex" ? "CVV (4 digits)" : "CVV"} htmlFor="cc-cvv">
                        <div className="relative input-wrap">
                          <span className="input-icon">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                              <rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
                            </svg>
                          </span>
                          <input
                            id="cc-cvv"
                            type="password"
                            inputMode="numeric"
                            value={cvv}
                            onChange={(e) => setCvv(e.target.value.replace(/\D/g, "").slice(0, cvvMax))}
                            onFocus={() => setCvvFocused(true)}
                            onBlur={() => setCvvFocused(false)}
                            placeholder={network === "amex" ? "••••" : "•••"}
                            autoComplete="cc-csc"
                            className="checkout-input"
                          />
                        </div>
                      </FormField>
                    </div>
                  </div>

                  {/* Pay button */}
                  <button
                    onClick={handlePay}
                    disabled={!isValid || processing}
                    className={`w-full rounded-2xl py-[15px] text-[15px] font-bold flex items-center justify-center gap-2.5 transition-all duration-200 ${
                      isValid && !processing ? "pay-active text-white" : "pay-disabled"
                    }`}
                  >
                    {processing ? (
                      <>
                        <svg className="animate-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                          <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                        </svg>
                        Processing…
                      </>
                    ) : (
                      <>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                          <rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
                        </svg>
                        Pay $149.99
                      </>
                    )}
                  </button>

                  <p className="text-[11px] text-center text-neutral-400 dark:text-white/22 flex items-center justify-center gap-1.5">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    </svg>
                    256-bit SSL · PCI DSS compliant
                  </p>
                </div>
              )}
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
      radial-gradient(ellipse 100% 58% at 50% -8%, rgba(139,92,246,0.11) 0%, transparent 64%),
      #ede8ff;
  }
  .dark .page-bg {
    background:
      radial-gradient(ellipse 100% 58% at 50% -8%, rgba(139,92,246,0.16) 0%, transparent 64%),
      #060410;
  }

  /* Phone shell — device chrome, always dark */
  .phone-shell {
    width: 375px;
    height: 790px;
    border-radius: 46px;
    border: 8px solid #26203e;
    box-shadow:
      0 0 0 1px rgba(255,255,255,0.07),
      0 2px 6px rgba(0,0,0,0.28),
      0 40px 100px rgba(0,0,0,0.52);
    overflow: hidden;
    flex-shrink: 0;
  }

  /* Phone screen — responds to dark/light */
  .phone-screen {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    background: #f4f0ff;
  }
  .dark .phone-screen {
    background: #09071a;
  }

  /* Dynamic island */
  .dynamic-island {
    width: 118px;
    height: 34px;
    border-radius: 17px;
    background: #000;
    box-shadow: inset 0 0 0 1px rgba(255,255,255,0.08);
  }

  /* Home indicator */
  .home-bar {
    width: 118px;
    height: 5px;
    border-radius: 3px;
    background: rgba(0,0,0,0.16);
  }
  .dark .home-bar {
    background: rgba(255,255,255,0.16);
  }

  /* App header */
  .app-header {
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    background: rgba(244,240,255,0.93);
    border-bottom: 1px solid rgba(0,0,0,0.07);
  }
  .dark .app-header {
    background: rgba(9,7,26,0.93);
    border-bottom: 1px solid rgba(255,255,255,0.055);
  }
  .header-btn {
    background: rgba(0,0,0,0.07);
    color: rgba(0,0,0,0.48);
    transition: opacity 0.15s;
  }
  .dark .header-btn {
    background: rgba(255,255,255,0.09);
    color: rgba(255,255,255,0.6);
  }
  .header-btn:hover { opacity: 0.7; }

  /* Order card */
  .order-card {
    background: #fff;
    border: 1px solid rgba(139,92,246,0.10);
    box-shadow: 0 2px 10px rgba(139,92,246,0.055);
  }
  .dark .order-card {
    background: #100d22;
    border: 1px solid rgba(139,92,246,0.14);
    box-shadow: 0 2px 20px rgba(0,0,0,0.3);
  }
  .order-icon {
    background: rgba(139,92,246,0.11);
  }
  .dark .order-icon {
    background: rgba(139,92,246,0.18);
  }

  /* 3D Card scene */
  .card-scene {
    width: 100%;
    perspective: 1000px;
  }
  .card3d {
    width: 100%;
    height: 210px;
    position: relative;
    transform-style: preserve-3d;
    transition: transform 0.65s cubic-bezier(0.4,0.2,0.2,1);
  }
  .card3d.flipped {
    transform: rotateY(180deg);
  }
  .card-face {
    position: absolute;
    inset: 0;
    border-radius: 16px;
    backface-visibility: hidden;
    -webkit-backface-visibility: hidden;
    overflow: hidden;
    padding: 20px 22px;
    display: flex;
    flex-direction: column;
  }
  .card-front {
    background: linear-gradient(138deg, #3730a3 0%, #5b21b6 44%, #7c3aed 100%);
    box-shadow: 0 10px 36px rgba(91,33,182,0.42), 0 2px 8px rgba(0,0,0,0.22);
  }
  .card-back {
    background: linear-gradient(138deg, #312e81 0%, #4c1d95 44%, #5b21b6 100%);
    transform: rotateY(180deg);
    box-shadow: 0 10px 36px rgba(91,33,182,0.38);
  }
  .card-shine {
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0) 55%, rgba(255,255,255,0.07) 100%);
    pointer-events: none;
    z-index: 1;
  }
  .card-stripe {
    height: 44px;
    background: #080808;
    margin: 8px -22px 0;
    flex-shrink: 0;
  }

  /* Form inputs */
  .input-wrap { position: relative; }
  .checkout-input {
    width: 100%;
    border-radius: 13px;
    border: 1.5px solid transparent;
    padding: 13px 14px 13px 40px;
    font-size: 14px;
    outline: none;
    transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
    background: #ece6ff;
    color: #18083a;
  }
  .checkout-input::placeholder { color: rgba(90,60,140,0.38); }
  .checkout-input:focus {
    border-color: rgba(139,92,246,0.48);
    box-shadow: 0 0 0 3px rgba(139,92,246,0.11);
    background: #f0eaff;
  }
  .dark .checkout-input {
    background: rgba(255,255,255,0.065);
    color: #f0ecff;
  }
  .dark .checkout-input::placeholder { color: rgba(196,180,255,0.28); }
  .dark .checkout-input:focus {
    border-color: rgba(167,139,250,0.44);
    box-shadow: 0 0 0 3px rgba(139,92,246,0.14);
    background: rgba(255,255,255,0.09);
  }
  .input-icon {
    position: absolute;
    left: 13px;
    top: 50%;
    transform: translateY(-50%);
    color: rgba(124,58,237,0.45);
    pointer-events: none;
    transition: color 0.2s;
  }
  .input-wrap:focus-within .input-icon { color: rgba(124,58,237,0.82); }

  /* Autofill suppression */
  .phone-screen input:-webkit-autofill,
  .phone-screen input:-webkit-autofill:hover,
  .phone-screen input:-webkit-autofill:focus {
    -webkit-box-shadow: 0 0 0 1000px #ece6ff inset !important;
    -webkit-text-fill-color: #18083a !important;
    caret-color: #18083a;
  }
  .dark .phone-screen input:-webkit-autofill,
  .dark .phone-screen input:-webkit-autofill:hover,
  .dark .phone-screen input:-webkit-autofill:focus {
    -webkit-box-shadow: 0 0 0 1000px #181526 inset !important;
    -webkit-text-fill-color: #f0ecff !important;
    caret-color: #f0ecff;
  }

  /* Pay button */
  .pay-active {
    background: #7c3aed;
    box-shadow: 0 8px 28px rgba(124,58,237,0.38);
    cursor: pointer;
  }
  .pay-active:hover { background: #6d28d9; box-shadow: 0 8px 36px rgba(124,58,237,0.50); }
  .pay-active:active { transform: scale(0.985); box-shadow: 0 4px 14px rgba(124,58,237,0.24); }
  .pay-disabled {
    background: rgba(139,92,246,0.07);
    color: rgba(124,58,237,0.3);
    cursor: not-allowed;
  }
  .dark .pay-disabled {
    background: rgba(255,255,255,0.05);
    color: rgba(255,255,255,0.2);
  }

  /* Scrollbar */
  .no-scrollbar { scrollbar-width: none; }
  .no-scrollbar::-webkit-scrollbar { display: none; }

  /* Animations */
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(18px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  .animate-fade-up { animation: fadeUp 0.55s ease forwards; }
`;
