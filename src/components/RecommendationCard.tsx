"use client";

import { useState } from "react";
import { CheckCircle2, Sparkles, ShieldCheck, Wind } from "lucide-react";
import { PinLookupResult, getRecommendation, getTdsBand } from "@/lib/health";

interface RecommendationCardProps {
  result: PinLookupResult;
  onBookTest: () => void;
}

export function RecommendationCard({ result, onBookTest }: RecommendationCardProps) {
  const [mode, setMode] = useState<"smart" | "buy">("smart");
  const peakAqi = Math.max(...result.monthlyAqi);
  const rec = getRecommendation(result.tdsPpm, peakAqi);
  const band = getTdsBand(result.tdsPpm);

  return (
    <section className="animate-fade-up rounded-3xl border border-sky-100 bg-white p-5 shadow-lg shadow-sky-900/5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="inline-flex items-center gap-1 rounded-full bg-sky-50 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#0066CC] ring-1 ring-sky-200">
            <Sparkles className="h-3 w-3" />
            Recommended for {band.rangeText}
          </span>
          <h3 className="mt-1.5 text-lg font-extrabold text-slate-900">
            Best Livpure Match for {result.cityName}
          </h3>
        </div>

        {/* Toggle: Livpure Smart Rental vs Buy Purifier */}
        <div className="inline-flex rounded-xl bg-slate-100 p-1 text-xs font-bold">
          <button
            type="button"
            onClick={() => setMode("smart")}
            className={`rounded-lg px-3 py-1.5 transition ${
              mode === "smart"
                ? "bg-[#0066CC] text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Livpure Smart Rental
          </button>
          <button
            type="button"
            onClick={() => setMode("buy")}
            className={`rounded-lg px-3 py-1.5 transition ${
              mode === "buy"
                ? "bg-[#0066CC] text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Buy Purifier
          </button>
        </div>
      </div>

      {/* One-line reason */}
      <p className="mt-3 rounded-xl bg-sky-50/70 px-3.5 py-2.5 text-xs font-medium leading-relaxed text-[#003D7A]">
        {rec.reason}
      </p>

      {/* Product Details Card */}
      {mode === "smart" ? (
        <div className="mt-4 rounded-2xl border border-sky-200/80 bg-gradient-to-br from-white to-sky-50/40 p-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-700 ring-1 ring-emerald-200">
                {rec.smartPlan.highlight}
              </span>
              <h4 className="mt-1.5 text-base font-extrabold text-slate-900">
                {rec.smartPlan.name}
              </h4>
            </div>
            <div className="text-right">
              <div className="text-2xl font-extrabold text-[#0066CC]">
                {rec.smartPlan.pricePerMonth}
              </div>
              <div className="text-[11px] font-medium text-slate-500">
                Zero AMC • Cancel anytime
              </div>
            </div>
          </div>

          <ul className="mt-3.5 space-y-2">
            {rec.smartPlan.specs.map((spec) => (
              <li
                key={spec}
                className="flex items-center gap-2 text-xs font-medium text-slate-700"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0066CC]" />
                {spec}
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="mt-4 rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-slate-50/70 p-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <span className="rounded-md bg-sky-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#0066CC] ring-1 ring-sky-200">
                {rec.buyOption.tech}
              </span>
              <h4 className="mt-1.5 text-base font-extrabold text-slate-900">
                {rec.buyOption.name}
              </h4>
            </div>
            <div className="text-right">
              <div className="text-2xl font-extrabold text-slate-900">
                {rec.buyOption.price}
              </div>
              <div className="text-[11px] font-medium text-slate-500">
                Indicative MRP • Free demo
              </div>
            </div>
          </div>

          <ul className="mt-3.5 space-y-2">
            {rec.buyOption.specs.map((spec) => (
              <li
                key={spec}
                className="flex items-center gap-2 text-xs font-medium text-slate-700"
              >
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#0066CC]" />
                {spec}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Optional Air Purifier Companion for High-AQI Cities */}
      {rec.airAddon && (
        <div className="mt-3.5 flex items-start gap-3 rounded-2xl border border-amber-200/80 bg-amber-50/50 p-3.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
            <Wind className="h-4 w-4" />
          </div>
          <div className="text-xs">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="font-bold text-slate-900">{rec.airAddon.name}</span>
              <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">
                {rec.airAddon.badge}
              </span>
            </div>
            <p className="mt-0.5 leading-relaxed text-slate-600">
              {rec.airAddon.reason}
            </p>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={onBookTest}
        className="mt-4 w-full rounded-2xl bg-[#003D7A] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#002D5C] active:scale-[0.99]"
      >
        Verify exact tap TDS — Book a free water test
      </button>
    </section>
  );
}
