export function BrandMark({ className = "size-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <rect width="64" height="64" rx="14" className="fill-ink" />
      <path
        d="M14 46V18l18 16 18-16v28"
        fill="none"
        stroke="#fff"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Brand() {
  return (
    <a href="#top" className="inline-flex items-center gap-2.5 text-[0.95rem] font-medium tracking-tight text-ink no-underline">
      <BrandMark />
      <span>
        Mashabe <strong className="font-semibold">Ventures</strong>
      </span>
    </a>
  );
}
