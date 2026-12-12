import { Activity, BookOpen, Database, Shield, ShieldCheck } from "lucide-react";
import { eventguard } from "@/data/projects";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { buttonClass } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { EventGuardArchitecture } from "./EventGuardArchitecture";

const features = [
  { title: "Secure, durable intake", detail: "Verifies HMAC-SHA256 signatures and commits each event to PostgreSQL before returning HTTP 202.", icon: Database },
  { title: "Fault recovery", detail: "Workers reclaim expired leases, retry with backoff and defer delivery while a destination circuit is open.", icon: Shield },
  { title: "Idempotent delivery", detail: "If a delivery times out after commit, a retry returns the stored confirmation without creating a second order.", icon: ShieldCheck },
  { title: "Anomaly monitoring", detail: "Isolation Forest flags unusual delivery patterns, including slow responses that still return HTTP 200.", icon: Activity },
];

export function EventGuardCaseStudy() {
  const { title, subtitle, description, stack, links } = eventguard;

  return (
    <article id="eventguard" aria-labelledby="eventguard-title">
      <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.03fr] lg:gap-10">
        <div className="min-w-0">
          <p className="font-mono text-[11px] tracking-[0.18em] text-accent uppercase">Flagship project · 01</p>
          <h3 id="eventguard-title" className="mt-4 font-display text-5xl leading-none font-bold tracking-tight text-fg sm:text-6xl">{title}</h3>
          <p className="mt-3 font-display text-xl leading-snug text-balance text-gradient sm:text-2xl">{subtitle}</p>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-pretty text-muted sm:text-base">{description}</p>
          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technology stack">
            {stack.map((tool) => (
              <li key={tool} className="rounded-full border border-line-strong bg-surface/60 px-2.5 py-1 font-mono text-[11px] text-muted">{tool}</li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <a href={links.repo} target="_blank" rel="noreferrer" className={buttonClass("primary")}>
              <GitHubIcon className="size-4" /> Source Code
            </a>
            <a href={links.readme} target="_blank" rel="noreferrer" className={buttonClass("secondary")}>
              <BookOpen className="size-4" aria-hidden="true" /> Documentation
            </a>
          </div>
          <p className="mt-3 text-xs text-muted">Engineering prototype · Runs locally with Docker Compose</p>
        </div>
        <Reveal delay={0.12} className="min-w-0">
          <EventGuardArchitecture caption="Webhook delivery and monitoring · Illustrated flow" />
        </Reveal>
      </div>

      <section aria-labelledby="eventguard-features" className="mt-6">
        <h4 id="eventguard-features" className="mb-3 font-display text-lg font-semibold text-fg">Key engineering features</h4>
        <ul className="feature-grid grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ title, detail, icon: Icon }) => (
            <li key={title} className="card p-4">
              <h5 className="flex items-center gap-2 font-display text-sm font-semibold text-fg">
                <Icon className="size-4 shrink-0 text-accent" aria-hidden="true" />{title}
              </h5>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{detail}</p>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
