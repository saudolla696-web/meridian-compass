import type { ReactNode } from "react";
import { MoveHorizontal } from "lucide-react";

export function ShieldHero({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section id="top" className="home-hero">
      <div className="studio-width hero-layout">
        <div className="hero-copy">
          <p className="studio-label">{label}</p>
          {children}
        </div>
        <div
          className="shield-target"
          role="img"
          aria-label="Meridian Digital shield. Drag or use arrow keys to rotate."
        />
        <span className="rotate-hint">
          <MoveHorizontal size={17} aria-hidden="true" />
          Drag to rotate
        </span>
      </div>
    </section>
  );
}
