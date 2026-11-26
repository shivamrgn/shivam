"use client";

import { motion } from "framer-motion";
import { Download, ArrowRight, Circle } from "lucide-react";
import { identity } from "@/data/portfolio";
import { cn } from "@/lib/cn";
import dynamic from "next/dynamic";

const CrashDemo = dynamic(() => import("@/components/CrashDemo"), {
  ssr: false,
  loading: () => (
    <div
      className="glass-panel rounded-[32px] h-[420px] flex items-center justify-center"
      aria-hidden="true"
    >
      <span className="text-[var(--text-secondary)] text-sm">Loading demo…</span>
    </div>
  ),
});

const AboutTile = dynamic(() => import("@/components/AboutTile"), { ssr: true });

const EASE = [0.32, 0.72, 0, 1] as const;

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-dvh flex flex-col items-center justify-start pt-[clamp(96px,14vw,160px)] pb-16 px-4"
      aria-labelledby="hero-name"
    >
      {/* Centered hero content */}
      <motion.div
        className="text-center max-w-4xl mx-auto w-full"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {/* Status pill */}
        <motion.div variants={item} className="flex justify-center mb-6">
          <span
            className={cn(
              "inline-flex items-center gap-2 glass-chip rounded-full px-4 py-2 text-sm font-medium",
              "text-[var(--text-secondary)]"
            )}
          >
            <Circle
              size={8}
              fill="var(--success)"
              stroke="none"
              className="animate-pulse"
              aria-hidden="true"
            />
            {identity.statusPill}
          </span>
        </motion.div>

        {/* Name — h1 */}
        <motion.h1
          id="hero-name"
          variants={item}
          className="hero-name mb-6"
        >
          {identity.name}
        </motion.h1>

        {/* Subhead */}
        <motion.p
          variants={item}
          className="text-[var(--text-secondary)] text-xl md:text-2xl leading-snug max-w-2xl mx-auto mb-10"
          style={{ letterSpacing: "-0.01em" }}
        >
          {identity.subhead}
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          variants={item}
          className="flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              const el = document.getElementById("projects");
              if (!el) return;
              const lenis = (window as Window & { __lenis?: { scrollTo: (el: HTMLElement, opts: object) => void } }).__lenis;
              if (lenis) lenis.scrollTo(el, { offset: -80, duration: 1.2 });
              else el.scrollIntoView({ behavior: "smooth" });
            }}
            className="btn-primary w-full sm:w-auto"
          >
            View projects
          </a>
          {identity.resumeUrl && (
            <a
              href={identity.resumeUrl}
              download
              className="btn-secondary w-full sm:w-auto"
            >
              <Download size={15} strokeWidth={1.75} aria-hidden="true" />
              Download résumé
            </a>
          )}
        </motion.div>
      </motion.div>

      {/* Crash recovery demo */}
      <motion.div
        className="w-full max-w-[1200px] mx-auto mt-16 px-0 md:px-4"
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.6, ease: EASE }}
      >
        <CrashDemo />
      </motion.div>

      {/* About tile */}
      <div className="w-full max-w-[1200px] mx-auto mt-6 px-0 md:px-4">
        <AboutTile />
      </div>
    </section>
  );
}
