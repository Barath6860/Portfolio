"use client";

import { useId, useRef } from "react";
import { motion } from "framer-motion";
import { skillCategories, type Skill, type SkillCategory } from "@/data/skills";
import { EASE, viewportOnce } from "@/lib/motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechIcon, techColor } from "@/components/ui/TechIcon";
import { trackPointer } from "./ProjectCard";

function SkillChip({ skill }: { skill: Skill }) {
  const tooltipId = useId();
  const tooltip = useRef<HTMLSpanElement>(null);

  function placeTooltip(chip: HTMLLIElement) {
    const label = tooltip.current;
    if (!label) return;
    const { left, width } = chip.getBoundingClientRect();
    const viewportWidth = document.documentElement.clientWidth;
    const labelWidth = label.offsetWidth;
    const centered = left + (width - labelWidth) / 2;
    const start = Math.max(12, Math.min(centered, viewportWidth - labelWidth - 12));
    label.style.left = `${start - left}px`;
  }

  return (
    <li
      tabIndex={0}
      aria-describedby={tooltipId}
      onPointerEnter={(event) => placeTooltip(event.currentTarget)}
      onFocus={(event) => placeTooltip(event.currentTarget)}
      className="group/chip relative flex items-center gap-2.5 rounded-xl border border-line bg-surface-2/50 py-2 pr-3.5 pl-2 text-sm text-fg transition-all duration-300 outline-none hover:-translate-y-0.5 hover:border-[color-mix(in_srgb,var(--chip)_50%,transparent)] hover:bg-surface-2 focus-visible:border-accent/60"
      style={{ "--chip": techColor(skill.icon) } as React.CSSProperties}
    >
      <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-line bg-surface transition-transform duration-300 group-hover/chip:scale-110">
        <TechIcon name={skill.icon} className="size-4" />
      </span>
      {skill.name}
      {/* Hover / focus description */}
      <span
        id={tooltipId}
        ref={tooltip}
        role="tooltip"
        className="pointer-events-none absolute bottom-full left-0 z-20 mb-2 w-[min(13rem,calc(100vw-1.5rem))] translate-y-1 rounded-lg border border-line-strong bg-surface px-3 py-2 text-xs leading-relaxed text-muted opacity-0 shadow-xl transition-[opacity,translate] duration-300 group-hover/chip:translate-y-0 group-hover/chip:opacity-100 group-focus-visible/chip:translate-y-0 group-focus-visible/chip:opacity-100"
      >
        {skill.description}
      </span>
    </li>
  );
}

function CategoryCard({ category }: { category: SkillCategory }) {
  return (
    <div
      onPointerMove={trackPointer}
      className="card spotlight card-interaction h-full p-5 sm:p-6"
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="font-display text-base font-semibold text-fg">{category.label}</h3>
        <span className="rounded-full border border-line px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-subtle uppercase">
          Using
        </span>
      </div>
      <ul className="flex flex-wrap gap-2">
        {category.skills.map((s) => (
          <SkillChip key={s.name} skill={s} />
        ))}
      </ul>
    </div>
  );
}

export function TechArsenal() {
  return (
    <section id="expertise" aria-labelledby="expertise-title" className="relative overflow-x-clip py-20 md:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-1/3 -z-10 h-96 bg-[radial-gradient(50%_50%_at_50%_50%,var(--glow-2),transparent)]" />
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading
          id="expertise-title"
          eyebrow="02 · Expertise"
          title={
            <>
              Tools I <span className="text-gradient">build with</span>
            </>
          }
          description="Hover or focus a skill to see how I use it."
          className="!mb-10"
        />
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
          className="grid gap-4 md:grid-cols-2 lg:grid-cols-3"
        >
          {skillCategories.map((c) => (
            <motion.div
              key={c.id}
              variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } } }}
              className="min-w-0"
            >
              <CategoryCard category={c} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
