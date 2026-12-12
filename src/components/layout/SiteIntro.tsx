import { profile } from "@/data/profile";

export function SiteIntro() {
  return (
    <div className="site-intro" aria-hidden="true">
      <div className="site-intro-lockup">
        <div className="site-intro-mark">{profile.initials}</div>
        <p className="font-display text-sm font-semibold tracking-[0.22em] text-fg">{profile.displayName}</p>
        <span className="site-intro-track" />
      </div>
    </div>
  );
}
