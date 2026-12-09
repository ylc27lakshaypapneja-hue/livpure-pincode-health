"use client";

import { useState } from "react";
import { X, CheckCircle2, MessageCircle, ShieldCheck } from "lucide-react";
import { PinLookupResult } from "@/lib/health";

interface BookTestModalProps {
  open: boolean;
  onClose: () => void;
  result: PinLookupResult | null;
}

export function BookTestModal({ open, onClose, result }: BookTestModalProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [pincodeOverride, setPincodeOverride] = useState<string | null>(null);
  const [society, setSociety] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const pincode = pincodeOverride ?? result?.pincode ?? "";

  function handleClose() {
    setError("");
    setPincodeOverride(null);
    onClose();
  }

  if (!open) return null;

  const whatsappNumber =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") || "918800000000";

  const whatsappText = encodeURIComponent(
    `Hi Livpure! I'd like to book a free doorstep water TDS test.\n` +
      `Name: ${name.trim() || "(Not filled)"}\n` +
      `Pin Code: ${pincode || result?.pincode || "(Not filled)"}${
        result?.cityName ? ` (${result.cityName})` : ""
      }\n` +
      `Society: ${society.trim() || "(Not filled)"}\n` +
      (result ? `Indicative TDS shown: ${result.tdsPpm} ppm` : "")
  );

  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${whatsappText}`;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cleanPhone = phone.replace(/\D/g, "");
    const cleanPin = pincode.replace(/\D/g, "");

    if (name.trim().length < 2) {
      setError("Please enter your name.");
      return;
    }
    if (!/^[6-9][0-9]{9}$/.test(cleanPhone)) {
      setError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }
    if (!/^[1-9][0-9]{5}$/.test(cleanPin)) {
      setError("Please enter a valid 6-digit Indian pin code.");
      return;
    }
    if (society.trim().length < 2) {
      setError("Please enter your society or apartment name.");
      return;
    }

    setError("");
    try {
      const existing = JSON.parse(localStorage.getItem("livpure_demo_leads") || "[]");
      existing.unshift({
        name: name.trim(),
        phone: cleanPhone,
        pincode: cleanPin,
        society: society.trim(),
        city: result?.cityName || "",
        indicativeTds: result?.tdsPpm || null,
        createdAt: new Date().toISOString(),
      });
      localStorage.setItem("livpure_demo_leads", JSON.stringify(existing.slice(0, 20)));
    } catch {
      // Ignore storage errors in private browsing
    }

    setSubmitted(true);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 p-0 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="book-modal-title"
      onClick={handleClose}
    >
      <div
        className="animate-fade-up w-full max-w-md rounded-t-3xl bg-white p-6 shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="inline-block rounded-full bg-sky-50 px-2.5 py-0.5 text-[11px] font-bold text-[#0066CC] ring-1 ring-sky-200">
              Free Doorstep Visit
            </span>
            <h3 id="book-modal-title" className="mt-1 text-lg font-extrabold text-slate-900">
              Book a free water test
            </h3>
            <p className="text-xs text-slate-500">
              A Livpure technician checks your exact tap TDS in 5 minutes — zero obligation.
            </p>
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="rounded-full p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {submitted ? (
          <div className="mt-5 space-y-4">
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
              <h4 className="mt-2 text-base font-extrabold text-emerald-950">
                Water test request received!
              </h4>
              <p className="mt-1 text-xs leading-relaxed text-emerald-800">
                Thanks, <strong>{name}</strong>. Our demo request for{" "}
                <strong>{society}</strong> (PIN {pincode}) is logged. Want an instant slot
                confirmation on WhatsApp?
              </p>
            </div>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#1EBE5D]"
            >
              <MessageCircle className="h-4 w-4" />
              Confirm slot on WhatsApp
            </a>

            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                handleClose();
              }}
              className="w-full rounded-2xl border border-slate-200 py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-50"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">
                Full Name
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Rohan Sharma"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#0066CC] focus:ring-2 focus:ring-sky-100"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  Mobile Number
                </label>
                <input
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  required
                  placeholder="9876543210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#0066CC] focus:ring-2 focus:ring-sky-100"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  Pin Code
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  required
                  placeholder="122001"
                  value={pincode}
                  onChange={(e) => setPincodeOverride(e.target.value.replace(/\D/g, "").slice(0, 6))}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#0066CC] focus:ring-2 focus:ring-sky-100"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">
                Society / Apartment Name
              </label>
              <input
                type="text"
                required
                placeholder="e.g. DLF Phase 4 / Prestige Shantiniketan"
                value={society}
                onChange={(e) => setSociety(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#0066CC] focus:ring-2 focus:ring-sky-100"
              />
            </div>

            {error && (
              <p className="rounded-xl bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-2xl bg-[#0066CC] px-5 py-3.5 text-sm font-bold text-white shadow-md shadow-sky-600/20 transition hover:bg-[#0052A3] active:scale-[0.99]"
            >
              Book Free Water Test
            </button>

            <div className="relative py-1 text-center">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-100" />
              </div>
              <span className="relative bg-white px-2.5 text-[11px] font-medium text-slate-400">
                or book faster via WhatsApp
              </span>
            </div>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50/70 px-4 py-3 text-xs font-bold text-emerald-800 transition hover:bg-emerald-100"
            >
              <MessageCircle className="h-4 w-4 text-[#25D366]" />
              Chat on WhatsApp instead
            </a>

            <p className="flex items-center justify-center gap-1 text-[11px] text-slate-400">
              <ShieldCheck className="h-3.5 w-3.5 text-sky-500" />
              Demo form — no spam calls, stored only in your browser.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
