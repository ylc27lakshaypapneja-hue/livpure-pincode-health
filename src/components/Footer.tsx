import Link from "next/link";
import { CITIES } from "@/lib/health";

export function Footer() {
  const featuredCities = CITIES.slice(0, 12);

  return (
    <footer className="mt-14 border-t border-sky-100 bg-white">
      <div className="mx-auto max-w-2xl px-4 py-8">
        <div className="mb-6">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Explore City Water &amp; Air Reports
            </h3>
            <Link
              href="/water-quality"
              className="text-xs font-semibold text-[#0066CC] hover:underline"
            >
              All 30 cities →
            </Link>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {featuredCities.map((city) => (
              <Link
                key={city.slug}
                href={`/water-quality/${city.slug}`}
                className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 transition hover:border-sky-300 hover:bg-sky-50 hover:text-[#0066CC]"
              >
                {city.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="rounded-xl bg-slate-50 p-3.5 text-[11px] leading-relaxed text-slate-500">
          <strong className="font-semibold text-slate-700">Indicative Data Notice:</strong>{" "}
          Water TDS and 12-month seasonal AQI values shown are indicative city-level demo
          estimates (mapped from India Post pin code lookups, with optional live WAQI feed).
          Actual tap TDS varies by building, tank, and water source — book a free doorstep
          TDS test for an exact reading.
        </div>

        <div className="mt-5 flex flex-col items-center justify-between gap-2 border-t border-slate-100 pt-5 text-xs text-slate-500 sm:flex-row">
          <p className="font-semibold text-[#003D7A]">
            Demo built by Lakshay Papneja
          </p>
          <p className="text-[11px] text-slate-400">
            Independent lead-gen concept for Livpure • No login required
          </p>
        </div>
      </div>
    </footer>
  );
}
