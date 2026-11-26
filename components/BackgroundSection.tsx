"use client";

import { motion } from "framer-motion";
import { education, credentials, problemSolving } from "@/data/portfolio";
import { GraduationCap, Code2, Award } from "lucide-react";

const EASE = [0.32, 0.72, 0, 1] as const;

function BackgroundTile({
  title,
  icon: Icon,
  children,
  delay = 0,
}: {
  title: string;
  icon: React.ElementType;
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      className="glass-panel rounded-[24px] p-7 relative overflow-hidden h-full"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay, ease: EASE }}
    >
      <div
        className="absolute inset-0 rounded-[24px] pointer-events-none"
        style={{ boxShadow: "inset 0 1px 0 var(--glass-highlight)" }}
        aria-hidden="true"
      />
      <div className="flex items-center gap-3 mb-5">
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center"
          style={{ background: "rgba(10,132,255,0.1)", border: "1px solid rgba(10,132,255,0.2)" }}
        >
          <Icon size={18} strokeWidth={1.75} className="text-[var(--accent)]" aria-hidden="true" />
        </div>
        <h3 className="font-semibold text-[var(--text-primary)]" style={{ letterSpacing: "-0.015em" }}>
          {title}
        </h3>
      </div>
      {children}
    </motion.div>
  );
}

export default function BackgroundSection() {
  return (
    <section
      id="background"
      className="relative z-10 px-4 md:px-8 py-[var(--section-gap)]"
      aria-labelledby="background-heading"
    >
      <div className="max-w-[1200px] mx-auto">
        <h2 id="background-heading" className="section-heading mb-12">
          Background
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Education */}
          <BackgroundTile title="Education" icon={GraduationCap} delay={0}>
            <p className="text-lg font-semibold text-[var(--text-primary)] mb-1" style={{ letterSpacing: "-0.02em" }}>
              {education.institution}
            </p>
            <p className="text-sm text-[var(--text-secondary)] mb-3">{education.degree}</p>
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-sm">
                <span className="text-[var(--text-secondary)]">CGPA</span>
                <span className="font-semibold text-[var(--text-primary)]">{education.cgpa}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-[var(--text-secondary)]">Period</span>
                <span className="font-medium text-[var(--text-secondary)]">{education.period}</span>
              </div>
            </div>
          </BackgroundTile>

          {/* Problem solving */}
          <BackgroundTile title="Problem solving" icon={Code2} delay={0.08}>
            <div className="mb-4">
              <span
                className="text-4xl font-bold text-[var(--text-primary)]"
                style={{ letterSpacing: "-0.04em" }}
                aria-label={`${problemSolving.total} problems solved`}
              >
                {problemSolving.total}
              </span>
              <span className="text-[var(--text-secondary)] ml-2 text-sm">problems solved</span>
            </div>

            <div className="space-y-2.5 mb-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-[var(--text-secondary)]">LeetCode</span>
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-[var(--text-primary)] text-sm">{problemSolving.leetcode.count}</span>
                  <span
                    className="px-2 py-0.5 rounded text-xs font-mono border border-[rgba(10,132,255,0.3)] text-[var(--accent)]"
                    style={{ background: "rgba(10,132,255,0.08)" }}
                  >
                    rating {problemSolving.leetcode.contestRating}
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-[var(--text-secondary)]">GeeksforGeeks</span>
                <span className="font-semibold text-[var(--text-primary)] text-sm">{problemSolving.geeksforgeeks.count}</span>
              </div>
            </div>

            <div>
              <p className="text-xs text-[var(--text-tertiary)] mb-2">Focus areas</p>
              <div className="flex flex-wrap gap-1.5">
                {problemSolving.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="px-2.5 py-1 glass-chip rounded-full text-xs text-[var(--text-secondary)]"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </BackgroundTile>

          {/* Credentials */}
          <BackgroundTile title="Credentials" icon={Award} delay={0.16}>
            <ul className="space-y-4">
              {credentials.map((cred) => (
                <li key={cred.title} className="border-b border-[var(--glass-border)] last:border-0 pb-4 last:pb-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <span className="font-medium text-[var(--text-primary)] text-sm leading-tight">
                      {cred.title}
                    </span>
                    <span className="text-xs text-[var(--text-tertiary)] shrink-0 mt-0.5">{cred.year}</span>
                  </div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-xs text-[var(--text-secondary)]">{cred.issuer}</span>
                    <span
                      className="px-1.5 py-0.5 rounded text-[10px] font-medium border border-[rgba(48,209,88,0.3)] text-[#30D158]"
                      style={{ background: "rgba(48,209,88,0.08)" }}
                    >
                      {cred.level}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--text-tertiary)] leading-relaxed">
                    {cred.summary}
                  </p>
                </li>
              ))}
            </ul>
          </BackgroundTile>
        </div>
      </div>
    </section>
  );
}
