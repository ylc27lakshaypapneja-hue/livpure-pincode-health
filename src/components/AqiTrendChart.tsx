"use client";

import { useState } from "react";
import { Wind } from "lucide-react";
import { MONTHS, getAqiCategory } from "@/lib/health";

interface AqiTrendChartProps {
  monthlyAqi: number[];
  aqiSource: "live-waqi" | "indicative-json";
  airNote: string;
}

export function AqiTrendChart({ monthlyAqi, aqiSource, airNote }: AqiTrendChartProps) {
  const currentMonthIdx = new Date().getMonth();
  const [selectedIdx, setSelectedIdx] = useState<number>(currentMonthIdx);

  const width = 560;
  const height = 170;
  const padLeft = 34;
  const padRight = 14;
  const padTop = 18;
  const padBottom = 26;

  const maxVal = Math.max(400, ...monthlyAqi);
  const chartW = width - padLeft - padRight;
  const chartH = height - padTop - padBottom;

  const points = monthlyAqi.map((val, idx) => {
    const x = padLeft + (idx / 11) * chartW;
    const y = padTop + chartH - (Math.min(val, maxVal) / maxVal) * chartH;
    return { x, y, val, month: MONTHS[idx] };
  });

  const linePath = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(" ");

  const areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${(
    padTop + chartH
  ).toFixed(1)} L ${points[0].x.toFixed(1)} ${(padTop + chartH).toFixed(1)} Z`;

  const selected = points[selectedIdx] ?? points[currentMonthIdx];
  const selectedCat = getAqiCategory(selected.val);
  const peakAqi = Math.max(...monthlyAqi);
  const peakMonth = MONTHS[monthlyAqi.indexOf(peakAqi)];
  const avgAqi = Math.round(monthlyAqi.reduce((a, b) => a + b, 0) / monthlyAqi.length);

  const gridLines = [100, 200, 300, 400];

  return (
    <div className="rounded-2xl border border-slate-100 bg-slate-50/80 p-4">
      <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
        <div>
          <div className="flex items-center gap-1.5">
            <Wind className="h-4 w-4 text-[#0066CC]" />
            <h3 className="text-sm font-bold text-slate-900">
              12-Month Seasonal AQI Trend
            </h3>
          </div>
          <p className="mt-0.5 text-xs text-slate-500">
            Tap any month • Avg <strong className="text-slate-700">{avgAqi}</strong> • Peak{" "}
            <strong className="text-slate-700">
              {peakAqi} ({peakMonth})
            </strong>
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          <span
            className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${selectedCat.bgClass} ${selectedCat.colorClass}`}
          >
            {selected.month}: {selected.val} AQI ({selectedCat.label})
          </span>
        </div>
      </div>

      <div className="w-full overflow-hidden">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-auto w-full select-none"
          role="img"
          aria-label="12-month seasonal AQI line chart"
        >
          <defs>
            <linearGradient id="aqiAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0066CC" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#0066CC" stopOpacity="0.02" />
            </linearGradient>
          </defs>

          {gridLines.map((level) => {
            if (level > maxVal) return null;
            const y = padTop + chartH - (level / maxVal) * chartH;
            return (
              <g key={level}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={width - padRight}
                  y2={y}
                  stroke="#E2E8F0"
                  strokeDasharray="3 3"
                  strokeWidth="1"
                />
                <text
                  x={padLeft - 6}
                  y={y + 3.5}
                  textAnchor="end"
                  className="fill-slate-400 text-[10px] font-medium"
                >
                  {level}
                </text>
              </g>
            );
          })}

          <path d={areaPath} fill="url(#aqiAreaGrad)" />
          <path
            d={linePath}
            fill="none"
            stroke="#0066CC"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {points.map((pt, idx) => {
            const cat = getAqiCategory(pt.val);
            const isSelected = idx === selectedIdx;
            const isCurrent = idx === currentMonthIdx;
            return (
              <g
                key={pt.month}
                className="cursor-pointer"
                onClick={() => setSelectedIdx(idx)}
                onMouseEnter={() => setSelectedIdx(idx)}
              >
                {/* Invisible wider hit target for mobile taps */}
                <circle cx={pt.x} cy={pt.y} r="14" fill="transparent" />
                {isSelected && (
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r="8"
                    fill={cat.hex}
                    fillOpacity="0.2"
                  />
                )}
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isSelected ? "4.8" : "3.4"}
                  fill={cat.hex}
                  stroke="#FFFFFF"
                  strokeWidth="1.6"
                />
                <text
                  x={pt.x}
                  y={height - 7}
                  textAnchor="middle"
                  className={`text-[10px] ${
                    isSelected
                      ? "fill-[#003D7A] font-bold"
                      : isCurrent
                      ? "fill-[#0066CC] font-semibold"
                      : "fill-slate-400 font-medium"
                  }`}
                >
                  {pt.month}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
        <span>{airNote}</span>
        <span className="shrink-0 rounded bg-white px-2 py-0.5 font-medium text-slate-500 ring-1 ring-slate-200">
          {aqiSource === "live-waqi" ? "Live WAQI + Indicative trend" : "Indicative AQI"}
        </span>
      </div>
    </div>
  );
}
