/** Logo geometry (1024 grid). Shared with src/app/icon.svg and public/brand/*.svg. */
export const LOGO_M = "M211 532 301 213 512 457 723 213 812 532 743 551 690 360 512 566 333 360 280 551z";
export const LOGO_CHEVRON = "M225 662 267 606 512 784 757 606 799 662 512 873z";

/** Mashabe Ventures logo: the M takes the current text colour; the chevron is the site's muted grey. */
export function BrandMark({ className = "h-7 w-auto" }: { className?: string }) {
  return (
    <svg viewBox="200 200 624 684" aria-hidden="true" className={className}>
      <path d={LOGO_M} fill="currentColor" />
      <path d={LOGO_CHEVRON} className="fill-muted" />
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
