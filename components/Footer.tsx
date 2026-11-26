"use client";

import { ChevronUp } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollTop = () => {
    const lenis = (window as Window & { __lenis?: { scrollTo: (target: number, opts?: object) => void } }).__lenis;
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.2 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="relative z-10 px-4 md:px-8 pb-24 md:pb-12">
      <div className="max-w-[1200px] mx-auto">
        <div className="border-t border-[var(--glass-border)] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-[var(--text-tertiary)]">
            © {year} Shivam K. All rights reserved.
          </p>
          <button
            onClick={scrollTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors focus-ring rounded-lg px-2 py-1"
          >
            <ChevronUp size={15} strokeWidth={1.75} aria-hidden="true" />
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
