"use client";

import { useEffect, useState } from "react";
import { nav } from "@/content/site";
import { Brand } from "./BrandMark";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      id="top"
      className={`sticky top-0 z-50 border-b bg-bg/80 backdrop-blur-md backdrop-saturate-150 transition-colors ${
        scrolled || open ? "border-line" : "border-transparent"
      }`}
    >
      <div className="mx-auto flex h-15 max-w-[1120px] items-center justify-between px-4 sm:px-6">
        <Brand />

        <button
          type="button"
          className="p-2.5 md:hidden"
          aria-expanded={open}
          aria-controls="nav-links"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <span className={`my-[5px] block h-[1.5px] w-5 bg-ink transition ${open ? "translate-y-[6.5px] rotate-45" : ""}`} />
          <span className={`my-[5px] block h-[1.5px] w-5 bg-ink transition ${open ? "opacity-0" : ""}`} />
          <span className={`my-[5px] block h-[1.5px] w-5 bg-ink transition ${open ? "-translate-y-[6.5px] -rotate-45" : ""}`} />
        </button>

        <nav
          id="nav-links"
          aria-label="Primary"
          className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-15 flex-col border-b border-line bg-bg px-4 pt-1 pb-5 md:static md:flex md:flex-row md:items-center md:gap-7 md:border-0 md:bg-transparent md:p-0`}
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("a")) setOpen(false);
          }}
        >
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="border-b border-line py-3 text-[0.95rem] text-ink-soft no-underline hover:text-ink md:border-0 md:py-0 md:text-sm"
            >
              {item.label}
            </a>
          ))}
          <a href="#contact" className="btn btn-primary mt-4 md:mt-0 md:px-3.5 md:py-1.5 md:text-[0.82rem]">
            Contact us
          </a>
        </nav>
      </div>
    </header>
  );
}
