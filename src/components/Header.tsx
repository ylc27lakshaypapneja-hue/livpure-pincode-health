import Link from "next/link";
import { Droplets } from "lucide-react";

interface HeaderProps {
  onBookClick?: () => void;
}

export function Header({ onBookClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-sky-100 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-2xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0066CC] text-white shadow-sm transition-transform group-hover:scale-105">
            <Droplets className="h-5 w-5" strokeWidth={2.3} />
          </div>
          <div className="leading-tight">
            <div className="flex items-center gap-1.5">
              <span className="text-base font-extrabold tracking-tight text-[#003D7A]">
                Livpure
              </span>
              <span className="rounded-full bg-sky-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#0066CC] ring-1 ring-sky-200/80">
                Pin-Code Health
              </span>
            </div>
            <p className="text-[11px] font-medium text-slate-500">
              Water TDS &amp; Air Quality Check
            </p>
          </div>
        </Link>

        {onBookClick ? (
          <button
            type="button"
            onClick={onBookClick}
            className="rounded-full bg-[#0066CC] px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#0052A3] active:scale-[0.98]"
          >
            Free Water Test
          </button>
        ) : (
          <Link
            href="/#check"
            className="rounded-full bg-sky-50 px-3.5 py-1.5 text-xs font-semibold text-[#0066CC] ring-1 ring-sky-200 transition hover:bg-sky-100"
          >
            Check Pin Code
          </Link>
        )}
      </div>
    </header>
  );
}
