"use client";

import { useEffect, useState } from "react";

// Transparent (blend-mode) over the hero's first screen; once the page moves it
// becomes a solid bar so section labels never slide visibly underneath the logo.
export function Nav() {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid
          ? "border-b border-cream/10 bg-bordeaux-deep/92 text-cream backdrop-blur-md"
          : "nav-blend pointer-events-none border-b border-transparent"
      }`}
    >
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-[1500px] items-center justify-between px-3 sm:h-20 sm:px-8">
        <a href="#collection" className="pointer-events-auto flex min-h-11 min-w-11 items-center gap-3 px-2 text-xs tracking-wide">
          <span aria-hidden className="flex flex-col gap-[5px]">
            <span className="block h-px w-6 bg-current" />
            <span className="block h-px w-6 bg-current" />
          </span>
          <span className="sr-only sm:not-sr-only">Collection</span>
        </a>
        <a href="#top" aria-label="Ondine, back to top" className="pointer-events-auto flex min-h-11 flex-col items-center justify-center px-2 text-center">
          <span className="display block text-2xl tracking-[0.26em] sm:text-3xl sm:tracking-[0.28em]">ONDINE</span>
          <span className={`eyebrow mt-1 hidden text-[0.55rem] opacity-80 ${solid ? "" : "sm:block"}`}>The art of the slow hour</span>
        </a>
        <a href="#enquiry" className="pointer-events-auto flex min-h-11 items-center whitespace-nowrap px-2 text-xs tracking-wide">
          <span className="hidden sm:inline">Private enquiry</span>
          <span className="sm:hidden">Enquire</span>
          <span aria-hidden className="ml-1 inline-block text-[0.6rem]">↗</span>
        </a>
      </nav>
    </header>
  );
}
