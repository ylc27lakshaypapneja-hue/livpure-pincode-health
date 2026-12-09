import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Droplets, Wind } from "lucide-react";
import { CITIES, getTdsBand } from "@/lib/health";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "India Water Quality & AQI by City (30 Cities) | Livpure Pin-Code Health",
  description:
    "Browse indicative water TDS (ppm) and 12-month seasonal AQI trends across 30 major Indian cities, with Livpure purifier recommendations.",
};

export default function WaterQualityDirectoryPage() {
  const sorted = [...CITIES].sort((a, b) => b.tdsPpm - a.tdsPpm);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="mx-auto w-full max-w-2xl flex-1 px-4 pt-6 sm:pt-10">
        <div className="rounded-3xl bg-gradient-to-br from-[#003D7A] to-[#0066CC] p-6 text-white shadow-lg">
          <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-sky-100">
            30 Indian Cities • Indicative Data
          </span>
          <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight sm:text-3xl">
            Water Quality (TDS) &amp; AQI Across India
          </h1>
          <p className="mt-1.5 text-xs leading-relaxed text-sky-100 sm:text-sm">
            Select your city below to view its indicative water TDS band, 12-month
            seasonal AQI curve, and recommended Livpure purifier or Smart rental plan.
          </p>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {sorted.map((city) => {
            const band = getTdsBand(city.tdsPpm);
            const peakAqi = Math.max(...city.monthlyAqi);

            return (
              <Link
                key={city.slug}
                href={`/water-quality/${city.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-sky-100 bg-white p-4 shadow-xs transition hover:border-sky-300 hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h2 className="text-base font-extrabold text-slate-900 group-hover:text-[#0066CC]">
                      {city.name}
                    </h2>
                    <p className="text-xs text-slate-500">
                      {city.state} • PIN {city.samplePincode}
                    </p>
                  </div>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${band.badgeBg} ${band.badgeText}`}
                  >
                    {band.label}
                  </span>
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
                  <div className="flex items-center gap-3 text-slate-600">
                    <span className="inline-flex items-center gap-1 font-bold text-slate-900">
                      <Droplets className="h-3.5 w-3.5 text-[#0066CC]" />
                      {city.tdsPpm} ppm
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-500">
                      <Wind className="h-3.5 w-3.5 text-sky-500" />
                      Peak {peakAqi} AQI
                    </span>
                  </div>
                  <ArrowRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#0066CC]" />
                </div>
              </Link>
            );
          })}
        </div>
      </main>

      <Footer />
    </div>
  );
}
