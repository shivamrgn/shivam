"use client";

import { useEffect, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import { X, Github, ExternalLink } from "lucide-react";
import { type Project } from "@/data/portfolio";
import { cn } from "@/lib/cn";

const EASE = [0.32, 0.72, 0, 1] as const;

function TechChip({ label }: { label: string }) {
  return (
    <span className="glass-chip px-3 py-1.5 rounded-full text-xs font-medium text-[var(--text-secondary)]">
      {label}
    </span>
  );
}

export default function ProjectOverlay({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Focus trap
  useEffect(() => {
    const el = overlayRef.current;
    if (!el) return;

    // Focus close button on mount
    setTimeout(() => closeButtonRef.current?.focus(), 50);

    const focusable = el.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "Tab") {
        if (e.shiftKey) {
          if (document.activeElement === first) {
            e.preventDefault();
            last?.focus();
          }
        } else {
          if (document.activeElement === last) {
            e.preventDefault();
            first?.focus();
          }
        }
      }
    };

    el.addEventListener("keydown", handleKeyDown);
    return () => el.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  // Render markdown-ish details
  const renderDetails = (text: string) => {
    return text.split("\n\n").map((block, i) => {
      if (block.startsWith("**") && block.includes(":**")) {
        const [heading, ...rest] = block.split(":**");
        const h = heading.replace(/\*\*/g, "");
        const body = rest.join(":").trim();
        return (
          <div key={i} className="mb-4">
            <h4 className="font-semibold text-[var(--text-primary)] mb-1" style={{ letterSpacing: "-0.01em" }}>
              {h}
            </h4>
            <p className="text-[var(--text-secondary)] leading-relaxed">{body}</p>
          </div>
        );
      }
      return (
        <p key={i} className="text-[var(--text-secondary)] leading-relaxed mb-4">
          {block}
        </p>
      );
    });
  };

  return (
    <>
      {/* Backdrop */}
      <motion.div
        className="fixed inset-0 z-50 overlay-backdrop"
        style={{ background: "rgba(0,0,0,0.6)" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <motion.div
        ref={overlayRef}
        role="dialog"
        aria-modal="true"
        aria-label={project.name}
        className={cn(
          "fixed z-50 glass-panel",
          // Desktop: centered sheet
          "md:top-[5dvh] md:left-1/2 md:-translate-x-1/2 md:w-full md:max-w-2xl md:max-h-[90dvh] md:rounded-[32px]",
          // Mobile: bottom sheet
          "max-md:bottom-0 max-md:left-0 max-md:right-0 max-md:max-h-[90dvh] max-md:rounded-t-[28px]"
        )}
        initial={{
          opacity: 0,
          y: 60,
          scale: 0.97,
        }}
        animate={{
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.4, ease: EASE },
        }}
        exit={{
          opacity: 0,
          y: 40,
          scale: 0.97,
          transition: { duration: 0.3 },
        }}
      >
        {/* Inset highlight */}
        <div
          className="absolute inset-0 rounded-[inherit] pointer-events-none"
          style={{ boxShadow: "inset 0 1px 0 var(--glass-highlight)" }}
          aria-hidden="true"
        />

        {/* Drag handle (mobile) */}
        <div
          className="md:hidden flex justify-center pt-3 pb-1"
          aria-hidden="true"
        >
          <div className="w-10 h-1 rounded-full bg-[var(--glass-border)]" />
        </div>

        {/* Scrollable content */}
        <div
          className="overflow-y-auto max-h-[80dvh] md:max-h-[85dvh] p-7 md:p-10"
          data-lenis-prevent
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-4 mb-6">
            <div>
              <h3
                className="text-2xl font-semibold text-[var(--text-primary)] mb-2"
                style={{ letterSpacing: "-0.025em" }}
              >
                {project.name}
              </h3>
              <p className="text-[var(--text-secondary)]">{project.summary}</p>
            </div>
            <button
              ref={closeButtonRef}
              onClick={onClose}
              aria-label="Close project details"
              className="shrink-0 w-9 h-9 rounded-full glass-chip flex items-center justify-center hover:text-[var(--text-primary)] transition-colors focus-ring"
            >
              <X size={16} strokeWidth={1.75} />
            </button>
          </div>

          {/* Tech stack */}
          <div className="flex flex-wrap gap-2 mb-7">
            {project.stack.map((s) => (
              <TechChip key={s} label={s} />
            ))}
          </div>

          {/* Details */}
          <div className="text-base">
            {renderDetails(project.details)}
          </div>

          {/* Key facts */}
          <div
            className="mt-6 rounded-2xl border border-[var(--glass-border)] p-5"
            style={{ background: "rgba(255,255,255,0.03)" }}
          >
            <h4 className="text-sm font-semibold text-[var(--text-secondary)] mb-3 uppercase tracking-wide" style={{ letterSpacing: "0.08em" }}>
              Key results
            </h4>
            <ul className="space-y-2">
              {project.keyFacts.map((fact) => (
                <li key={fact} className="flex items-start gap-2 text-sm text-[var(--text-secondary)]">
                  <span className="mt-[5px] w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" aria-hidden="true" />
                  {fact}
                </li>
              ))}
            </ul>
          </div>

          {/* Links */}
          {(project.github || project.demo) && (
            <div className="flex gap-3 mt-7">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary gap-2"
                >
                  <Github size={15} strokeWidth={1.75} aria-hidden="true" />
                  GitHub
                </a>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary gap-2"
                >
                  <ExternalLink size={15} strokeWidth={1.75} aria-hidden="true" />
                  Live demo
                </a>
              )}
            </div>
          )}
        </div>
      </motion.div>
    </>
  );
}
