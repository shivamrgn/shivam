"use client";

import { motion } from "framer-motion";
import { skillGroups } from "@/data/portfolio";
import { cn } from "@/lib/cn";

const EASE = [0.32, 0.72, 0, 1] as const;

function SkillChip({ label }: { label: string }) {
  return (
    <span className="inline-flex px-3 py-1.5 glass-chip rounded-full text-sm font-medium text-[var(--text-secondary)] whitespace-nowrap">
      {label}
    </span>
  );
}

function SkillTile({
  group,
  delay = 0,
}: {
  group: (typeof skillGroups)[number];
  delay?: number;
}) {
  return (
    <motion.div
      className="glass-panel rounded-[24px] p-6 relative overflow-hidden h-full"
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
      <h3
        className="text-base font-semibold text-[var(--text-primary)] mb-4"
        style={{ letterSpacing: "-0.015em" }}
      >
        {group.label}
      </h3>
      <div className="flex flex-wrap gap-2">
        {group.skills.map((skill) => (
          <SkillChip key={skill} label={skill} />
        ))}
      </div>
    </motion.div>
  );
}

export default function SkillsSection() {
  const [core, languages, backend, tools, frontend] = skillGroups;

  return (
    <section
      id="skills"
      className="relative z-10 px-4 md:px-8 py-[var(--section-gap)]"
      aria-labelledby="skills-heading"
    >
      <div className="max-w-[1200px] mx-auto">
        <h2 id="skills-heading" className="section-heading mb-12">
          Skills
        </h2>

        {/* Bento grid — unequal tiles */}
        <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-4 auto-rows-auto">
          {/* Core systems — largest, spans full width on mobile, 7 cols on desktop */}
          <div className="md:col-span-4 lg:col-span-7">
            <SkillTile group={core} delay={0} />
          </div>

          {/* Languages — 2 cols on tablet, 5 on desktop */}
          <div className="md:col-span-2 lg:col-span-5">
            <SkillTile group={languages} delay={0.08} />
          </div>

          {/* Backend and storage — full row on tablet, 7 on desktop */}
          <div className="md:col-span-6 lg:col-span-7">
            <SkillTile group={backend} delay={0.12} />
          </div>

          {/* Developer tools — 3 on desktop */}
          <div className="md:col-span-3 lg:col-span-3">
            <SkillTile group={tools} delay={0.16} />
          </div>

          {/* Frontend — 2 on desktop */}
          <div className="md:col-span-3 lg:col-span-2">
            <SkillTile group={frontend} delay={0.2} />
          </div>
        </div>

        <p className="mt-6 text-sm text-[var(--text-tertiary)]">
          No percentages or bars — these reflect what I work with daily.
        </p>
      </div>
    </section>
  );
}
