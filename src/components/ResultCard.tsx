"use client";

import Link from "next/link";
import {
  MapPin,
  Droplets,
  CalendarCheck,
  Share2,
  Info,
  ExternalLink,
} from "lucide-react";
import { PinLookupResult, getTdsBand } from "@/lib/health";
import { AqiTrendChart } from "./AqiTrendChart";

interface ResultCardProps {
  result: PinLookupResult;
  onBookTest: () => void;
  onShareScore: () => void;
  showCitySeoLink?: boolean;
}

export function ResultCard({
  result,
  onBookTest,
  onShareScore,
  showCitySeoLink = true,
}: ResultCardProps) {
  const band = getTdsBand(result.tdsPpm);
  // Position on a 0..1000 ppm scale (clamped 4%..96%)
  const markerPct = Math.min(96, Math.max(4, (result.tdsPpm / 1000) * 100));

  return (
    <section className="animate-fade-up overflow-hidden rounded-3xl border border-sky-100 bg-white shadow-lg shadow-sky-900/5">
      {/* Top Location Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sky-100 bg-gradient-to-r from-[#003D7A] to-[#0066CC] px-5 py-4 text-white">
        <div className="flex items-start gap-2.5">
          <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/15">
            <MapPin className="h-4 w-4 text-sky-100" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-lg font-extrabold tracking-tight">
                {result.cityName}
              </h2>
              <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-xs font-bold tracking-wide">
                PIN {result.pincode}
              </span>
            </div>
            <p className="text-xs text-sky-100/90">
              {result.locality !== result.cityName ? `${result.locality}, ` : ""}
              {result.state}
            </p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold text-sky-50 ring-1 ring-white/20">
          <Info className="h-3 w-3" />
          Indicative
        </span>
      </div>

      <div className="space-y-5 p-5">
        {/* Water TDS Section */}
        <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <Droplets className="h-3.5 w-3.5 text-[#0066CC]" />
                Water TDS Level (Indicative)
              </div>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-4xl font-extrabold tracking-tight text-slate-900">
                  {result.tdsPpm}
                </span>
                <span className="text-sm font-semibold text-slate-500">ppm</span>
              </div>
            </div>

            <div className="text-right">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${band.badgeBg} ${band.badgeText}`}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: band.hex }}
                />
                {band.label} ({band.rangeText})
              </span>
              <p className="mt-1 text-[11px] text-slate-500">{result.waterSource}</p>
            </div>
          </div>

          {/* 3-Zone TDS Scale Bar */}
          <div className="mt-4">
            <div className="relative h-3 w-full overflow-visible rounded-full bg-slate-200">
              <div className="flex h-full w-full overflow-hidden rounded-full">
                <div className="w-[30%] bg-emerald-400" title="Good: <300 ppm" />
                <div className="w-[30%] bg-amber-400" title="Hard: 300-600 ppm" />
                <div className="w-[40%] bg-rose-500" title="Unsafe: 600+ ppm" />
              </div>
              <div
                className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-500"
                style={{ left: `${markerPct}%` }}
              >
                <div className="h-5 w-5 rounded-full border-2 border-white bg-[#003D7A] shadow-md" />
              </div>
            </div>
            <div className="mt-1.5 flex justify-between text-[10px] font-semibold text-slate-400">
              <span>0 (Good)</span>
              <span>300 (Hard)</span>
              <span>600 (Unsafe)</span>
              <span>1000+ ppm</span>
            </div>
          </div>

          <p className="mt-3 text-xs leading-relaxed text-slate-600">
            {result.waterNote}
          </p>
        </div>

        {/* 12-Month AQI Line Chart */}
        <AqiTrendChart
          monthlyAqi={result.monthlyAqi}
          aqiSource={result.aqiSource}
          airNote={result.airNote}
        />

        {/* Plain-Language Verdict */}
        <div className="rounded-2xl border border-sky-100 bg-sky-50/70 p-4">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#0066CC]">
            Plain-Language Verdict
          </div>
          <p className="mt-1 text-sm font-medium leading-relaxed text-slate-800">
            {result.verdict}
          </p>
          {showCitySeoLink && result.matchedCitySlug && (
            <Link
              href={`/water-quality/${result.matchedCitySlug}`}
              className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-[#0066CC] hover:underline"
            >
              Open full {result.cityName} water &amp; air report
              <ExternalLink className="h-3 w-3" />
            </Link>
          )}
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <button
            type="button"
            onClick={onBookTest}
            className="flex items-center justify-center gap-2 rounded-2xl bg-[#0066CC] px-5 py-3.5 text-sm font-bold text-white shadow-md shadow-sky-600/20 transition hover:bg-[#0052A3] active:scale-[0.99]"
          >
            <CalendarCheck className="h-4 w-4" />
            Book a free water test
          </button>

          <button
            type="button"
            onClick={onShareScore}
            className="flex items-center justify-center gap-2 rounded-2xl border border-sky-200 bg-white px-5 py-3.5 text-sm font-bold text-[#003D7A] transition hover:border-sky-300 hover:bg-sky-50 active:scale-[0.99]"
          >
            <Share2 className="h-4 w-4 text-[#0066CC]" />
            Share my area&apos;s score
          </button>
        </div>
      </div>
    </section>
  );
}
