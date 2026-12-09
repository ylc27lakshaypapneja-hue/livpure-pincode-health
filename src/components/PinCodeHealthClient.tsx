"use client";

import { useState, useRef } from "react";
import { Search, Loader2, Droplets, Wind, ShieldCheck, ArrowRight } from "lucide-react";
import { PinLookupResult, lookupPincode } from "@/lib/health";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { ResultCard } from "./ResultCard";
import { RecommendationCard } from "./RecommendationCard";
import { BookTestModal } from "./BookTestModal";
import { ShareCardModal } from "./ShareCardModal";

const SAMPLE_PINS = [
  { pin: "122001", label: "Gurgaon" },
  { pin: "110001", label: "Delhi" },
  { pin: "560001", label: "Bengaluru" },
  { pin: "400001", label: "Mumbai" },
  { pin: "600001", label: "Chennai" },
  { pin: "682001", label: "Kochi" },
];

interface PinCodeHealthClientProps {
  initialResult?: PinLookupResult | null;
  heroTitle?: string;
  heroSubtitle?: string;
  showCitySeoLink?: boolean;
}

export function PinCodeHealthClient({
  initialResult = null,
  heroTitle = "What's in your water and air?",
  heroSubtitle = "Enter your 6-digit Indian pin code to see indicative water TDS, 12-month AQI trends, and the right Livpure purifier for your home.",
  showCitySeoLink = true,
}: PinCodeHealthClientProps) {
  const [pinInput, setPinInput] = useState(initialResult?.pincode ?? "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<PinLookupResult | null>(initialResult);
  const [bookOpen, setBookOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);

  const resultsRef = useRef<HTMLDivElement>(null);

  async function runLookup(targetPin: string) {
    const cleaned = targetPin.replace(/\D/g, "").slice(0, 6);
    setPinInput(cleaned);
    setError("");
    setLoading(true);

    const { result: found, error: err } = await lookupPincode(cleaned);
    setLoading(false);

    if (err || !found) {
      setError(err || "Could not look up that pin code.");
      return;
    }

    setResult(found);
    setTimeout(() => {
      resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    runLookup(pinInput);
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header onBookClick={() => setBookOpen(true)} />

      <main className="mx-auto w-full max-w-2xl flex-1 px-4 pt-6 sm:pt-10">
        {/* Hero Card */}
        <section
          id="check"
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#003D7A] via-[#005BB5] to-[#0284C7] p-6 text-white shadow-xl shadow-sky-900/15 sm:p-8"
        >
          <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-white/10 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-16 -left-10 h-44 w-44 rounded-full bg-sky-300/20 blur-2xl" />

          <div className="relative">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold tracking-wide text-sky-50 ring-1 ring-white/20">
              <Droplets className="h-3.5 w-3.5" />
              Livpure Pin-Code Health • Free Instant Check
            </div>

            <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              {heroTitle}
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-sky-100">
              {heroSubtitle}
            </p>

            {/* Single Input + Single Button */}
            <form onSubmit={handleSubmit} className="mt-5">
              <div className="flex flex-col gap-2.5 sm:flex-row">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={pinInput}
                    onChange={(e) => {
                      setPinInput(e.target.value.replace(/\D/g, "").slice(0, 6));
                      if (error) setError("");
                    }}
                    placeholder="Enter 6-digit Indian pin code (e.g. 122001)"
                    aria-label="Indian pin code"
                    className="w-full rounded-2xl border-2 border-transparent bg-white py-3.5 pl-11 pr-4 text-base font-bold tracking-wider text-slate-900 placeholder:font-normal placeholder:tracking-normal placeholder:text-slate-400 focus:border-sky-300 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#002855] px-6 py-3.5 text-sm font-extrabold text-white shadow-lg transition hover:bg-[#001D3D] disabled:opacity-60 sm:shrink-0"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Checking…
                    </>
                  ) : (
                    <>
                      Check Health
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>

              {error && (
                <p className="mt-2.5 rounded-xl bg-rose-500/20 px-3.5 py-2 text-xs font-semibold text-rose-100 ring-1 ring-rose-300/40">
                  {error}
                </p>
              )}
            </form>

            {/* Quick-try Sample Pin Codes */}
            <div className="mt-4 flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-[11px] font-semibold text-sky-200">
                Try:
              </span>
              {SAMPLE_PINS.map((item) => (
                <button
                  key={item.pin}
                  type="button"
                  onClick={() => runLookup(item.pin)}
                  className="rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold text-white transition hover:bg-white/25 active:scale-95"
                >
                  {item.pin} · {item.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Results Section */}
        <div ref={resultsRef} className="mt-6 scroll-mt-20 space-y-5">
          {result ? (
            <>
              <ResultCard
                result={result}
                onBookTest={() => setBookOpen(true)}
                onShareScore={() => setShareOpen(true)}
                showCitySeoLink={showCitySeoLink}
              />
              <RecommendationCard
                result={result}
                onBookTest={() => setBookOpen(true)}
              />
            </>
          ) : (
            /* Lightweight Trust / How-it-works Strip before first search */
            <section className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-sky-100 bg-white p-4 shadow-xs">
                <Droplets className="h-5 w-5 text-[#0066CC]" />
                <h2 className="mt-2 text-sm font-bold text-slate-900">
                  Water TDS Band
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">
                  See whether your area&apos;s indicative tap TDS is Good (&lt;300),
                  Hard (300–600), or Unsafe (600+ ppm).
                </p>
              </div>
              <div className="rounded-2xl border border-sky-100 bg-white p-4 shadow-xs">
                <Wind className="h-5 w-5 text-[#0066CC]" />
                <h2 className="mt-2 text-sm font-bold text-slate-900">
                  12-Month AQI Curve
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">
                  Spot monsoon relief vs. winter smog spikes across all 12 months for
                  your city.
                </p>
              </div>
              <div className="rounded-2xl border border-sky-100 bg-white p-4 shadow-xs">
                <ShieldCheck className="h-5 w-5 text-[#0066CC]" />
                <h2 className="mt-2 text-sm font-bold text-slate-900">
                  Right-Sized Purifier
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">
                  Don&apos;t over-buy RO when UV+UF suffices — get a transparent
                  Livpure Smart or Buy match.
                </p>
              </div>
            </section>
          )}
        </div>
      </main>

      <Footer />

      <BookTestModal
        open={bookOpen}
        onClose={() => setBookOpen(false)}
        result={result}
      />

      <ShareCardModal
        open={shareOpen}
        onClose={() => setShareOpen(false)}
        result={result}
      />
    </div>
  );
}
