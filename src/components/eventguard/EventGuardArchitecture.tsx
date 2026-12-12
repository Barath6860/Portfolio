"use client";

import { useId, useRef } from "react";
import { useInView } from "framer-motion";
import { Activity, Database, Fingerprint, Radio, Server, Shield, Webhook, Workflow } from "lucide-react";
import { usePrefersReducedMotion } from "@/lib/useReducedMotion";

const nodes = [
  { x: 22, y: 34, label: "Webhook", detail: "Signed event", icon: Webhook },
  { x: 226, y: 34, label: "HMAC gateway", detail: "Verify signature", icon: Fingerprint },
  { x: 430, y: 34, label: "FastAPI", detail: "Validate intake", icon: Server },
  { x: 430, y: 148, label: "PostgreSQL", detail: "Durable queue", icon: Database },
  { x: 226, y: 148, label: "Delivery worker", detail: "Claim a lease", icon: Workflow },
  { x: 22, y: 148, label: "Circuit breaker", detail: "Gate destination", icon: Shield },
  { x: 22, y: 282, label: "Receiver", detail: "Commit once", icon: Radio },
  { x: 430, y: 282, label: "Isolation Forest", detail: "Score telemetry", icon: Activity },
];

const routes = [
  {
    label: "Delivery",
    color: "var(--success)",
    path: "M106 66 H514 V180 H106 V314",
  },
  {
    label: "Retry / defer",
    color: "var(--warning)",
    path: "M106 213 V250 H602 V180 H598",
  },
  {
    label: "Failure",
    color: "var(--danger)",
    path: "M106 282 V213",
  },
  {
    label: "Monitoring",
    color: "var(--accent-2)",
    path: "M514 213 V282",
  },
] as const;

export function EventGuardArchitecture({ caption }: { caption?: string }) {
  const diagramId = useId();
  const figure = useRef<HTMLElement>(null);
  const inView = useInView(figure);
  const reduce = usePrefersReducedMotion();
  const animate = inView && !reduce;

  return (
    <figure ref={figure} className="card bg-grid relative overflow-hidden" aria-labelledby={diagramId}>
      <figcaption id={diagramId} className={caption ? "border-b border-line px-4 py-3 text-xs font-medium text-muted" : "sr-only"}>
        {caption ?? "Illustrative EventGuard architecture"}
        <span className="sr-only">. Signed webhooks pass through HMAC verification and FastAPI to a PostgreSQL queue. A worker delivers through a circuit breaker, while Isolation Forest scores telemetry independently.</span>
      </figcaption>
      <div className="relative">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--glow),transparent_66%)]" />
        <svg viewBox="0 0 620 372" className="relative block h-auto w-full" aria-hidden="true">
          <defs>
            {routes.map((route, index) => (
              <marker key={route.label} id={diagramId + index} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M1 1 7 4 1 7" fill="none" stroke={route.color} strokeWidth="1.3" />
              </marker>
            ))}
          </defs>
          {["M190 66 H226", "M394 66 H430", "M514 99 V148", "M430 180 H394", "M226 180 H190", "M106 213 V282"].map((path) => (
            <path key={path} d={path} fill="none" stroke="var(--success)" strokeOpacity=".85" strokeWidth="2" markerEnd={`url(#${diagramId}0)`} />
          ))}
          {routes.slice(1).map((route, index) => (
            <path key={route.label} d={route.path} fill="none" stroke={route.color} strokeWidth="1.4" strokeOpacity=".65" strokeDasharray={index === 1 ? "3 5" : "6 5"} markerEnd={`url(#${diagramId}${index + 1})`} />
          ))}
          {nodes.map(({ x, y, label, detail, icon: Icon }, index) => (
            <g key={label} transform={`translate(${x}, ${y})`}>
              <rect width="168" height="65" rx="12" fill="var(--surface)" stroke={index === 7 ? "var(--accent-2)" : "var(--accent)"} strokeOpacity={index === 7 ? 0.55 : 0.36} />
              <rect x="10" y="17" width="31" height="31" rx="7" fill="var(--surface-2)" stroke="var(--line-strong)" />
              <Icon x="16" y="23" width="19" height="19" color={index === 7 ? "var(--accent-2)" : "var(--accent)"} />
              <text x="49" y="29" fill="var(--fg)" fontSize="15" fontWeight="600">{label}</text>
              <text x="49" y="46" fill="var(--muted)" fontSize="12">{detail}</text>
            </g>
          ))}
          {animate && routes.map((route, index) => (
            <g key={route.label} opacity=".85">
              <animateMotion path={route.path} dur={index === 0 ? "4.5s" : `${2 + index * 0.4}s`} begin={`${index * 0.45}s`} repeatCount="1" />
              <set attributeName="visibility" to="hidden" begin={index === 0 ? "4.5s" : `${2 + index * 0.85}s`} />
              <circle r="8" fill={route.color} opacity=".24" />
              <circle r="3.5" fill={route.color} />
            </g>
          ))}
        </svg>
      </div>
    </figure>
  );
}
