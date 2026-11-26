"use client";

import { useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";
import { projects, type Project } from "@/data/portfolio";
import { useInView, useCountUp, usePointerFine } from "@/lib/hooks";
import { cn } from "@/lib/cn";
import dynamic from "next/dynamic";

const ProjectOverlay = dynamic(() => import("@/components/ProjectOverlay"), {
  ssr: false,
});

const EASE = [0.32, 0.72, 0, 1] as const;

// ── SVG diagrams ──────────────────────────────────────────────────────────────

function WritePathDiagram() {
  const steps = ["Write", "WAL", "MemTable", "SSTable", "Compaction"];
  return (
    <div
      className="rounded-xl border border-[var(--glass-border)] p-5 overflow-x-auto"
      style={{ background: "rgba(255,255,255,0.03)" }}
      role="img"
      aria-label="Storage engine write path: Write → WAL → MemTable → SSTable → Compaction"
    >
      <div className="flex items-center gap-0 min-w-max">
        {steps.map((step, i) => (
          <div key={step} className="flex items-center gap-0">
            <div
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-mono font-medium border",
                i === 0
                  ? "border-[var(--accent)] text-[var(--accent)] bg-[rgba(10,132,255,0.08)]"
                  : i === 1
                  ? "border-[rgba(48,209,88,0.4)] text-[#30D158] bg-[rgba(48,209,88,0.08)]"
                  : "border-[var(--glass-border)] text-[var(--text-secondary)] bg-[rgba(255,255,255,0.03)]"
              )}
            >
              {step}
            </div>
            {i < steps.length - 1 && (
              <svg
                width="28"
                height="16"
                viewBox="0 0 28 16"
                fill="none"
                aria-hidden="true"
                className="shrink-0"
              >
                <path
                  d="M2 8h18M20 8l-5-4M20 8l-5 4"
                  stroke="var(--text-tertiary)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function ViabilityGatesDiagram() {
  const gates = ["Soil", "Season", "Thermal", "Moisture", "pH"];
  return (
    <div
      className="rounded-xl border border-[var(--glass-border)] p-4"
      style={{ background: "rgba(255,255,255,0.03)" }}
      role="img"
      aria-label="CropsWise five viability gates: Soil, Season, Thermal, Moisture, pH"
    >
      <p className="text-xs text-[var(--text-secondary)] mb-3 font-mono">5 viability gates</p>
      <div className="flex flex-wrap gap-2">
        {gates.map((gate) => (
          <span
            key={gate}
            className="px-2 py-1 rounded-lg text-xs font-mono border border-[rgba(48,209,88,0.3)] text-[#30D158] bg-[rgba(48,209,88,0.07)]"
          >
            {gate}
          </span>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-2 text-xs font-mono text-[var(--text-tertiary)]">
        <span>20 env params</span>
        <span>→</span>
        <span className="text-[#30D158]">crop recommendation</span>
      </div>
    </div>
  );
}

function NodeGraphDiagram() {
  return (
    <div
      className="rounded-xl border border-[var(--glass-border)] p-4"
      style={{ background: "rgba(255,255,255,0.03)" }}
      role="img"
      aria-label="AgentOS node graph: nodes connected to LiteLLM router"
    >
      <svg
        viewBox="0 0 200 90"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
        aria-hidden="true"
      >
        {/* Node boxes */}
        <rect x="2" y="30" width="40" height="30" rx="6" fill="rgba(10,132,255,0.1)" stroke="rgba(10,132,255,0.4)" strokeWidth="1" />
        <text x="22" y="49" textAnchor="middle" fontSize="7" fill="var(--accent)">Input</text>
        
        <rect x="78" y="10" width="44" height="24" rx="6" fill="rgba(255,255,255,0.05)" stroke="var(--glass-border)" strokeWidth="1" />
        <text x="100" y="25" textAnchor="middle" fontSize="7" fill="var(--text-secondary)">LiteLLM</text>
        <text x="100" y="34" textAnchor="middle" fontSize="6" fill="var(--text-tertiary)">Router</text>

        <rect x="78" y="56" width="44" height="24" rx="6" fill="rgba(255,255,255,0.05)" stroke="var(--glass-border)" strokeWidth="1" />
        <text x="100" y="71" textAnchor="middle" fontSize="7" fill="var(--text-secondary)">Observe</text>
        <text x="100" y="80" textAnchor="middle" fontSize="6" fill="var(--text-tertiary)">Cost/latency</text>

        <rect x="154" y="30" width="44" height="30" rx="6" fill="rgba(48,209,88,0.1)" stroke="rgba(48,209,88,0.3)" strokeWidth="1" />
        <text x="176" y="49" textAnchor="middle" fontSize="7" fill="#30D158">Output</text>

        {/* Arrows */}
        <path d="M42 45 L78 22" stroke="var(--text-tertiary)" strokeWidth="1" strokeLinecap="round" />
        <path d="M42 45 L78 68" stroke="var(--text-tertiary)" strokeWidth="1" strokeLinecap="round" />
        <path d="M122 22 L154 42" stroke="var(--text-tertiary)" strokeWidth="1" strokeLinecap="round" />
        <path d="M122 68 L154 52" stroke="var(--text-tertiary)" strokeWidth="1" strokeLinecap="round" />
      </svg>
    </div>
  );
}

// ── Metric counter ────────────────────────────────────────────────────────────

interface MetricItem {
  value: number;
  suffix: string;
  prefix?: string;
  label: string;
}

function MetricsRow({ trigger }: { trigger: boolean }) {
  const metrics: MetricItem[] = [
    { value: 85, suffix: "K/s", label: "writes/sec" },
    { value: 120, suffix: "K/s", label: "reads/sec" },
    { value: 35, suffix: "ms", prefix: "<", label: "recovery after SIGKILL" },
    { value: 500, suffix: "+", label: "crash cycles, zero data loss" },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 my-8">
      {metrics.map((m) => (
        <MetricCell key={m.label} {...m} trigger={trigger} />
      ))}
    </div>
  );
}

function MetricCell({ value, suffix, prefix, label, trigger }: MetricItem & { trigger: boolean }) {
  const count = useCountUp(value, trigger, 1200);
  return (
    <div>
      <div className="metric-number tabular-nums" aria-live="polite">
        {prefix && <span className="text-[var(--text-secondary)] text-2xl">{prefix}</span>}
        {count}
        <span className="text-[var(--text-secondary)] text-2xl font-normal">{suffix}</span>
      </div>
      <p className="text-sm text-[var(--text-secondary)] mt-1 leading-tight">{label}</p>
    </div>
  );
}

// ── Project panel / card ──────────────────────────────────────────────────────

function TechChip({ label }: { label: string }) {
  return (
    <span className="glass-chip px-3 py-1 rounded-full text-xs font-medium text-[var(--text-secondary)]">
      {label}
    </span>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="flex gap-3">
      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.name} on GitHub`}
          className="inline-flex items-center justify-center w-9 h-9 rounded-full glass-chip hover:text-[var(--accent)] transition-colors focus-ring"
        >
          <Github size={16} strokeWidth={1.75} />
        </a>
      )}
      {project.demo && (
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.name} live demo`}
          className="inline-flex items-center justify-center w-9 h-9 rounded-full glass-chip hover:text-[var(--accent)] transition-colors focus-ring"
        >
          <ExternalLink size={16} strokeWidth={1.75} />
        </a>
      )}
    </div>
  );
}

// ── Flagship project (storage engine) ─────────────────────────────────────────

function FlagshipPanel({ project, onViewDetails }: { project: Project; onViewDetails: () => void }) {
  const { ref, inView } = useInView({ threshold: 0.2 });
  const pointerFine = usePointerFine();
  const [cursorPos, setCursorPos] = useState({ x: 50, y: 50 });
  const panelRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!panelRef.current || !pointerFine) return;
    const rect = panelRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setCursorPos({ x, y });
    panelRef.current.style.setProperty("--cursor-x", `${x}%`);
    panelRef.current.style.setProperty("--cursor-y", `${y}%`);
  }, [pointerFine]);

  return (
    <motion.div
      ref={(el) => {
        (ref as React.MutableRefObject<HTMLElement | null>).current = el;
        (panelRef as React.MutableRefObject<HTMLDivElement | null>).current = el;
      }}
      className="glass-panel rounded-[32px] p-8 md:p-10 relative overflow-hidden cursor-light-host"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: EASE }}
      onMouseMove={handleMouseMove}
      aria-labelledby="project-storage-name"
    >
      {/* Inset highlight */}
      <div className="absolute inset-0 rounded-[32px] pointer-events-none"
           style={{ boxShadow: "inset 0 1px 0 var(--glass-highlight)" }} aria-hidden="true" />
      {/* Cursor light */}
      {pointerFine && <div className="cursor-light" aria-hidden="true" />}

      <div className="relative z-10">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-2">
          <div>
            <h3
              id="project-storage-name"
              className="text-2xl md:text-3xl font-semibold text-[var(--text-primary)] mb-2"
              style={{ letterSpacing: "-0.025em" }}
            >
              {project.name}
            </h3>
            <p className="text-[var(--text-secondary)] text-lg max-w-2xl">
              {project.summary}
            </p>
          </div>
          <ProjectLinks project={project} />
        </div>

        <div className="flex flex-wrap gap-2 mb-6 mt-4">
          {project.stack.map((s) => <TechChip key={s} label={s} />)}
        </div>

        <WritePathDiagram />

        <MetricsRow trigger={inView} />

        <p className="text-xs text-[var(--text-tertiary)] mb-6">
          From my benchmarks and fault-injection tests
        </p>

        <button
          onClick={onViewDetails}
          className="btn-primary"
          aria-haspopup="dialog"
        >
          View details
        </button>
      </div>
    </motion.div>
  );
}

// ── Secondary project card ────────────────────────────────────────────────────

function ProjectCard({
  project,
  diagram,
  onViewDetails,
}: {
  project: Project;
  diagram: React.ReactNode;
  onViewDetails: () => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const pointerFine = usePointerFine();

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!panelRef.current || !pointerFine) return;
    const rect = panelRef.current.getBoundingClientRect();
    panelRef.current.style.setProperty("--cursor-x", `${((e.clientX - rect.left) / rect.width) * 100}%`);
    panelRef.current.style.setProperty("--cursor-y", `${((e.clientY - rect.top) / rect.height) * 100}%`);
  }, [pointerFine]);

  return (
    <motion.div
      ref={panelRef}
      className="glass-panel rounded-[24px] p-7 relative overflow-hidden cursor-light-host flex flex-col h-full"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: EASE }}
      onMouseMove={handleMouseMove}
    >
      <div className="absolute inset-0 rounded-[24px] pointer-events-none"
           style={{ boxShadow: "inset 0 1px 0 var(--glass-highlight)" }} aria-hidden="true" />
      {pointerFine && <div className="cursor-light" aria-hidden="true" />}

      <div className="relative z-10 flex flex-col h-full">
        <div className="flex justify-between items-start gap-4 mb-3">
          <h3 className="text-xl font-semibold text-[var(--text-primary)]" style={{ letterSpacing: "-0.02em" }}>
            {project.name}
          </h3>
          <ProjectLinks project={project} />
        </div>

        <p className="text-[var(--text-secondary)] text-base mb-4">
          {project.summary}
        </p>

        <div className="flex flex-wrap gap-2 mb-5">
          {project.stack.map((s) => <TechChip key={s} label={s} />)}
        </div>

        <div className="mb-5">{diagram}</div>

        <ul className="space-y-1.5 mb-6 flex-1">
          {project.keyFacts.map((fact) => (
            <li key={fact} className="flex items-start gap-2 text-sm text-[var(--text-secondary)]">
              <span className="mt-[5px] w-1 h-1 rounded-full bg-[var(--accent)] shrink-0" aria-hidden="true" />
              {fact}
            </li>
          ))}
        </ul>

        <button
          onClick={onViewDetails}
          className="btn-secondary self-start"
          aria-haspopup="dialog"
        >
          View details
        </button>
      </div>
    </motion.div>
  );
}

// ── Section ───────────────────────────────────────────────────────────────────

export default function ProjectsSection() {
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const triggerRef = useRef<Map<string, HTMLButtonElement>>(new Map());
  const [storageEngine, cropswise, agentos] = projects;

  const handleOpen = (slug: string) => {
    setActiveSlug(slug);
    if (typeof document !== "undefined") document.body.style.overflow = "hidden";
    const lenis = (window as Window & { __lenis?: { stop: () => void } }).__lenis;
    if (lenis) lenis.stop();
    history.pushState(null, "", `#project-${slug}`);
  };

  const handleClose = () => {
    setActiveSlug(null);
    if (typeof document !== "undefined") document.body.style.overflow = "";
    const lenis = (window as Window & { __lenis?: { start: () => void } }).__lenis;
    if (lenis) lenis.start();
    history.pushState(null, "", window.location.pathname);
    // Return focus to trigger
    if (activeSlug) {
      setTimeout(() => {
        // Find the button that opened the overlay
        const triggers = document.querySelectorAll(`[data-project-trigger="${activeSlug}"]`);
        (triggers[0] as HTMLElement)?.focus();
      }, 100);
    }
  };

  return (
    <section
      id="projects"
      className="relative z-10 px-4 md:px-8 py-[var(--section-gap)]"
      aria-labelledby="projects-heading"
    >
      <div className="max-w-[1200px] mx-auto">
        <h2 id="projects-heading" className="section-heading mb-12">
          Projects
        </h2>

        {/* Flagship */}
        <div className="mb-6">
          <FlagshipPanel
            project={storageEngine}
            onViewDetails={() => handleOpen(storageEngine.slug)}
          />
        </div>

        {/* Secondary pair */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ProjectCard
            project={cropswise}
            diagram={<ViabilityGatesDiagram />}
            onViewDetails={() => handleOpen(cropswise.slug)}
          />
          <ProjectCard
            project={agentos}
            diagram={<NodeGraphDiagram />}
            onViewDetails={() => handleOpen(agentos.slug)}
          />
        </div>
      </div>

      {/* Overlay */}
      <AnimatePresence>
        {activeSlug && (
          <ProjectOverlay
            project={projects.find((p) => p.slug === activeSlug)!}
            onClose={handleClose}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
