"use client";

import { useMemo, useState } from "react";
import { X, Download, Share2, Check } from "lucide-react";
import { MONTHS, PinLookupResult, getAqiCategory, getTdsBand } from "@/lib/health";

interface ShareCardModalProps {
  open: boolean;
  onClose: () => void;
  result: PinLookupResult | null;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines: number
) {
  const words = text.split(" ");
  let line = "";
  let currentY = y;
  let lineCount = 0;

  for (let i = 0; i < words.length; i++) {
    const testLine = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(testLine).width > maxWidth && line) {
      lineCount++;
      if (lineCount >= maxLines) {
        ctx.fillText(`${line.trim()}…`, x, currentY);
        return;
      }
      ctx.fillText(line, x, currentY);
      line = words[i];
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line) {
    ctx.fillText(line, x, currentY);
  }
}

function renderShareCardPng(result: PinLookupResult): string {
  const size = 1080;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";

  const band = getTdsBand(result.tdsPpm);
  const peakAqi = Math.max(...result.monthlyAqi);
  const peakMonth = MONTHS[result.monthlyAqi.indexOf(peakAqi)];
  const avgAqi = Math.round(
    result.monthlyAqi.reduce((a, b) => a + b, 0) / result.monthlyAqi.length
  );
  const peakCat = getAqiCategory(peakAqi);

  // Background gradient
  const bgGrad = ctx.createLinearGradient(0, 0, size, size);
  bgGrad.addColorStop(0, "#003D7A");
  bgGrad.addColorStop(0.55, "#0066CC");
  bgGrad.addColorStop(1, "#0EA5E9");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, size, size);

  // Subtle decorative circles
  ctx.fillStyle = "rgba(255, 255, 255, 0.06)";
  ctx.beginPath();
  ctx.arc(960, 120, 220, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(110, 960, 190, 0, Math.PI * 2);
  ctx.fill();

  // Header brand
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "800 42px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  ctx.fillText("Livpure", 72, 102);

  // Pill: PIN-CODE HEALTH
  drawRoundedRect(ctx, 240, 64, 240, 48, 24);
  ctx.fillStyle = "rgba(255,255,255,0.18)";
  ctx.fill();
  ctx.fillStyle = "#E0F2FE";
  ctx.font = "700 20px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  ctx.fillText("PIN-CODE HEALTH", 272, 95);

  // Indicative pill top-right
  drawRoundedRect(ctx, 836, 64, 172, 48, 24);
  ctx.fillStyle = "rgba(255,255,255,0.16)";
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "700 20px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  ctx.fillText("INDICATIVE", 864, 95);

  // Location Headline
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "800 58px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  ctx.fillText(`${result.cityName} • ${result.pincode}`, 72, 192);

  ctx.fillStyle = "#BAE6FD";
  ctx.font = "500 26px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  const subLoc =
    result.locality && result.locality !== result.cityName
      ? `${result.locality}, ${result.state}`
      : result.state;
  ctx.fillText(subLoc, 72, 232);

  // Main White Card
  drawRoundedRect(ctx, 64, 274, 952, 686, 40);
  ctx.fillStyle = "#FFFFFF";
  ctx.fill();

  // Top Metric Split: TDS (left) & AQI (right)
  // Left Box: TDS
  drawRoundedRect(ctx, 104, 314, 420, 224, 28);
  ctx.fillStyle = "#F8FAFC";
  ctx.fill();
  ctx.strokeStyle = "#E2E8F0";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = "#64748B";
  ctx.font = "700 20px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  ctx.fillText("WATER TDS LEVEL", 136, 360);

  ctx.fillStyle = "#0F172A";
  ctx.font = "800 76px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  ctx.fillText(`${result.tdsPpm}`, 136, 446);

  const tdsWidth = ctx.measureText(`${result.tdsPpm}`).width;
  ctx.fillStyle = "#64748B";
  ctx.font = "700 28px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  ctx.fillText("ppm", 148 + tdsWidth, 444);

  // TDS Band Pill
  drawRoundedRect(ctx, 136, 472, 230, 44, 22);
  ctx.fillStyle = band.hex;
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "700 22px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  ctx.fillText(`${band.label.toUpperCase()} (${band.rangeText})`, 156, 501);

  // Right Box: AQI
  drawRoundedRect(ctx, 556, 314, 420, 224, 28);
  ctx.fillStyle = "#F8FAFC";
  ctx.fill();
  ctx.strokeStyle = "#E2E8F0";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = "#64748B";
  ctx.font = "700 20px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  ctx.fillText("PEAK SEASONAL AQI", 588, 360);

  ctx.fillStyle = "#0F172A";
  ctx.font = "800 76px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  ctx.fillText(`${peakAqi}`, 588, 446);

  const aqiWidth = ctx.measureText(`${peakAqi}`).width;
  ctx.fillStyle = "#64748B";
  ctx.font = "700 26px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  ctx.fillText(`in ${peakMonth}`, 600 + aqiWidth, 444);

  drawRoundedRect(ctx, 588, 472, 320, 44, 22);
  ctx.fillStyle = peakCat.hex;
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "700 21px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  ctx.fillText(`${peakCat.label.toUpperCase()} • AVG ${avgAqi} AQI`, 608, 501);

  // 12-Month AQI Sparkline Section
  drawRoundedRect(ctx, 104, 566, 872, 198, 28);
  ctx.fillStyle = "#F8FAFC";
  ctx.fill();
  ctx.strokeStyle = "#E2E8F0";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = "#334155";
  ctx.font = "700 20px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  ctx.fillText("12-MONTH SEASONAL AQI TREND", 136, 606);

  const chartLeft = 140;
  const chartRight = 936;
  const chartTop = 626;
  const chartBottom = 720;
  const maxVal = Math.max(400, ...result.monthlyAqi);

  const pts = result.monthlyAqi.map((v, i) => ({
    x: chartLeft + (i / 11) * (chartRight - chartLeft),
    y: chartBottom - (v / maxVal) * (chartBottom - chartTop),
    v,
  }));

  ctx.beginPath();
  pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
  ctx.strokeStyle = "#0066CC";
  ctx.lineWidth = 5;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.stroke();

  pts.forEach((p, i) => {
    const cat = getAqiCategory(p.v);
    ctx.beginPath();
    ctx.arc(p.x, p.y, 7, 0, Math.PI * 2);
    ctx.fillStyle = cat.hex;
    ctx.fill();
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.fillStyle = "#64748B";
    ctx.font = "600 18px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(MONTHS[i], p.x, 748);
  });
  ctx.textAlign = "left";

  // Plain-language Verdict Box
  drawRoundedRect(ctx, 104, 790, 872, 134, 24);
  ctx.fillStyle = "#EFF6FF";
  ctx.fill();
  ctx.fillStyle = "#003D7A";
  ctx.font = "600 24px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  wrapText(ctx, result.verdict, 134, 836, 812, 36, 3);

  // Footer inside canvas
  ctx.fillStyle = "#E0F2FE";
  ctx.font = "600 22px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  ctx.fillText("Check your pin code • Livpure Pin-Code Health", 72, 1022);

  ctx.textAlign = "right";
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "700 22px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  ctx.fillText("Demo built by Lakshay Papneja", 1008, 1022);
  ctx.textAlign = "left";

  return canvas.toDataURL("image/png");
}

export function ShareCardModal({ open, onClose, result }: ShareCardModalProps) {
  const [copied, setCopied] = useState(false);

  const dataUrl = useMemo(() => {
    if (!open || !result || typeof document === "undefined") return "";
    return renderShareCardPng(result);
  }, [open, result]);

  if (!open || !result) return null;

  function handleDownload() {
    if (!dataUrl || !result) return;
    const a = document.createElement("a");
    a.href = dataUrl;
    a.download = `livpure-pincode-health-${result.pincode}.png`;
    a.click();
  }

  async function handleNativeShare() {
    if (!dataUrl || !result) return;
    try {
      const res = await fetch(dataUrl);
      const blob = await res.blob();
      const file = new File([blob], `livpure-pincode-health-${result.pincode}.png`, {
        type: "image/png",
      });

      if (navigator.share && navigator.canShare?.({ files: [file] })) {
        await navigator.share({
          title: `${result.cityName} (${result.pincode}) Water & Air Score`,
          text: `Indicative Water TDS in ${result.cityName} (${result.pincode}) is ${result.tdsPpm} ppm. Check your area on Livpure Pin-Code Health!`,
          files: [file],
        });
        return;
      }
    } catch {
      // Fall back to download if share cancelled or unsupported
    }
    handleDownload();
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/60 p-0 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-fade-up w-full max-w-md rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex items-center justify-between">
          <div>
            <h3 id="share-modal-title" className="text-base font-extrabold text-slate-900">
              Your Shareable Area Score Card
            </h3>
            <p className="text-xs text-slate-500">
              Ready for WhatsApp, Instagram Stories, or society groups
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            aria-label="Close share modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-inner">
          {dataUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={dataUrl}
              alt={`${result.cityName} (${result.pincode}) shareable water and air health card`}
              className="aspect-square w-full object-contain"
            />
          ) : (
            <div className="flex aspect-square items-center justify-center text-xs text-slate-500">
              Generating card…
            </div>
          )}
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={handleNativeShare}
            className="flex items-center justify-center gap-2 rounded-2xl bg-[#0066CC] px-4 py-3 text-xs font-bold text-white shadow-sm transition hover:bg-[#0052A3]"
          >
            {copied ? <Check className="h-4 w-4" /> : <Share2 className="h-4 w-4" />}
            {copied ? "Saved!" : "Share Card"}
          </button>

          <button
            type="button"
            onClick={handleDownload}
            className="flex items-center justify-center gap-2 rounded-2xl border border-sky-200 bg-sky-50/70 px-4 py-3 text-xs font-bold text-[#003D7A] transition hover:bg-sky-100"
          >
            <Download className="h-4 w-4" />
            Download PNG
          </button>
        </div>
      </div>
    </div>
  );
}
