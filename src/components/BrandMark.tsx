import { useId } from "react";

/** The geometry is shared with src/app/icon.svg and public/brand/*.svg. */
export const LOGO_M = "M11 37V9h8.5L32 22.5 44.5 9H53v28h-7.5V21.5L32 35 18.5 21.5V37z";
export const LOGO_CHEVRON = "M14 41.5l18 12 18-12";

/** Mashabe Ventures logo: the M takes the current text colour; the chevron uses the site's glow gradient. */
export function BrandMark({ className = "size-7" }: { className?: string }) {
  const id = useId();
  return (
    <svg viewBox="6 4 52 54" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={id} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#7c5cff" />
          <stop offset="0.5" stopColor="#38bdf8" />
          <stop offset="1" stopColor="#3ecf8e" />
        </linearGradient>
      </defs>
      <path d={LOGO_M} fill="currentColor" />
      <path d={LOGO_CHEVRON} fill="none" stroke={`url(#${id})`} strokeWidth="7.5" strokeLinecap="square" />
    </svg>
  );
}

export function Brand() {
  return (
    <a
      href="#top"
      aria-label="Mashabe Ventures home"
      className="inline-flex items-center gap-2.5 text-[0.95rem] font-medium tracking-tight text-ink no-underline"
    >
      <BrandMark />
      <span>
        Mashabe <strong className="font-semibold">Ventures</strong>
      </span>
    </a>
  );
}
