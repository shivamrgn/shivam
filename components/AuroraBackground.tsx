"use client";

import { usePrefersReducedMotion } from "@/lib/hooks";
import { cn } from "@/lib/cn";

export default function AuroraBackground() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <div
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      {/* Blob 1 — indigo, top-right */}
      <div
        className={cn(
          "aurora-blob",
          !reducedMotion && "animate-aurora-1"
        )}
        style={{
          width: "min(900px, 70vw)",
          height: "min(900px, 70vw)",
          top: "-20%",
          right: "-15%",
          background:
            "radial-gradient(circle, var(--aurora-1) 0%, transparent 70%)",
        }}
      />
      {/* Blob 2 — violet, bottom-left */}
      <div
        className={cn(
          "aurora-blob",
          !reducedMotion && "animate-aurora-2"
        )}
        style={{
          width: "min(700px, 60vw)",
          height: "min(700px, 60vw)",
          bottom: "10%",
          left: "-10%",
          background:
            "radial-gradient(circle, var(--aurora-2) 0%, transparent 70%)",
          animationDelay: "-8s",
        }}
      />
      {/* Blob 3 — cyan, mid-center */}
      <div
        className={cn(
          "aurora-blob",
          !reducedMotion && "animate-aurora-3"
        )}
        style={{
          width: "min(600px, 50vw)",
          height: "min(600px, 50vw)",
          top: "35%",
          left: "30%",
          background:
            "radial-gradient(circle, var(--aurora-3) 0%, transparent 70%)",
          animationDelay: "-18s",
        }}
      />
    </div>
  );
}
