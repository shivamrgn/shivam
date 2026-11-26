"use client";

import { about } from "@/data/portfolio";

export default function AboutTile() {
  return (
    <div className="glass-panel rounded-[24px] p-8 md:p-10 relative overflow-hidden">
      <div className="absolute inset-0 rounded-[24px] pointer-events-none"
           style={{ boxShadow: "inset 0 1px 0 var(--glass-highlight)" }}
           aria-hidden="true"
      />
      <h2
        className="text-sm font-semibold tracking-wide uppercase text-[var(--text-tertiary)] mb-4"
        style={{ letterSpacing: "0.08em" }}
      >
        About
      </h2>
      <p className="text-[var(--text-primary)] text-lg leading-relaxed max-w-3xl" style={{ color: "var(--text-primary)" }}>
        {about}
      </p>
    </div>
  );
}
