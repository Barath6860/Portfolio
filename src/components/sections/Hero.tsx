"use client";

import Image from "next/image";
import { ArrowDown, ArrowRight } from "lucide-react";
import { profile } from "@/data/profile";
import { scrollToSection } from "@/lib/utils";
import { buttonClass } from "@/components/ui/Button";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { RotatingText } from "@/components/interactive/RotatingText";
import { Ambient } from "@/components/visuals/Ambient";

/*
 * Entrance choreography (CSS, so it plays before hydration):
 * The opening screen starts clearing as the hero copy and portrait enter.
 */
const at = (ms: number) => ({ animationDelay: `${ms}ms` });

function HeroPortrait() {
  return (
    <figure className="animate-rise relative isolate mx-auto w-full max-w-[20rem] text-center lg:max-w-[22.5rem]" style={at(600)}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-[8%] -z-10 rounded-full bg-[radial-gradient(circle,var(--glow),transparent_70%)]" />
      <Image
        src="/barath-raj-portrait-outdoors.jpeg"
        alt={`Portrait of ${profile.name}`}
        width={960}
        height={1280}
        sizes="(min-width: 1024px) 360px, (min-width: 360px) 320px, calc(100vw - 40px)"
        preload
        className="hero-portrait h-auto w-full rounded-2xl"
      />
      <figcaption className="mt-4">
        <p className="font-display text-xl font-semibold tracking-wide text-fg sm:text-2xl">{profile.displayName}</p>
        <p className="mt-1 text-sm text-muted">{profile.subRole}</p>
      </figcaption>
    </figure>
  );
}

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-name" className="relative isolate flex min-h-[100svh] items-center overflow-x-clip pt-28 pb-24 lg:pt-24">
      <Ambient />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-5 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
        <div className="min-w-0">
          <p
            className="animate-rise inline-flex items-center gap-2.5 rounded-full border border-line-strong bg-surface/60 py-1.5 pr-4 pl-3 font-mono text-[11px] tracking-[0.16em] text-muted backdrop-blur"
            style={at(500)}
          >
            <span className="relative flex size-2" aria-hidden="true">
              <span className="animate-pulse-ring absolute inset-0 rounded-full bg-success" />
              <span className="relative size-2 rounded-full bg-success" />
            </span>
            {profile.systemStatus}
          </p>

          <p className="animate-rise mt-8 font-mono text-xs tracking-[0.3em] text-accent" style={at(650)}>
            {profile.label.toUpperCase()}
          </p>

          <h1 id="hero-name" className="mt-4 overflow-hidden pb-2">
            <span
              className="animate-mask-up block font-display text-[2.7rem] leading-[1] font-semibold tracking-[-0.03em] text-accent drop-shadow-[0_0_28px_var(--glow)] sm:text-6xl lg:text-7xl"
              style={at(620)}
            >
              {profile.displayName}
            </span>
          </h1>

          <p className="mt-5 font-display text-2xl leading-[1.15] font-medium tracking-tight text-silver sm:text-3xl lg:text-[2.15rem]">
            {profile.headlineLines.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-1">
                <span className={`animate-mask-up block ${i === 1 ? "text-gradient" : ""}`} style={at(700 + i * 85)}>
                  {line}
                </span>
              </span>
            ))}
          </p>

          <p className="animate-rise mt-6 font-mono text-sm text-muted" style={at(820)}>
            <span className="text-subtle">{"> "}</span>
            <RotatingText items={profile.descriptors} />
          </p>

          <p className="animate-rise mt-6 max-w-xl text-base leading-relaxed text-pretty text-muted sm:text-lg" style={at(875)}>
            {profile.summary}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("projects");
              }}
              className={buttonClass("primary", "animate-rise px-6")}
              style={at(940)}
            >
              Explore My Work
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </a>
            <a href={profile.github.url} target="_blank" rel="noopener noreferrer" className={buttonClass("secondary", "animate-rise px-6")} style={at(985)}>
              <GitHubIcon className="size-4" />
              GitHub Profile
            </a>
            <a
              href={profile.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="animate-rise group inline-flex min-h-11 items-center justify-center gap-2 px-3 text-sm text-muted transition-colors hover:text-fg sm:justify-start"
              style={at(1030)}
            >
              <LinkedInIcon className="size-4 transition-colors group-hover:text-accent" />
              Connect on LinkedIn
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>

        <div className="min-w-0">
          <HeroPortrait />
        </div>
      </div>

      <a
        href="#about"
        onClick={(e) => {
          e.preventDefault();
          scrollToSection("about");
        }}
        className="animate-fade-in absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-subtle transition-colors hover:text-fg md:flex"
        style={at(1120)}
        aria-label="Scroll to About section"
      >
        <span className="flex h-9 w-5 justify-center rounded-full border border-line-strong pt-1.5">
          <span className="animate-scroll-dot size-1 rounded-full bg-accent" />
        </span>
        <ArrowDown className="size-3.5" aria-hidden="true" />
      </a>
    </section>
  );
}
