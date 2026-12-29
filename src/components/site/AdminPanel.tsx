import type { ReactNode } from "react";
import { LockKeyhole } from "lucide-react";

export function AdminPanel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="admin-auth studio-width">
      <div className="surface-panel admin-panel">
        <p className="studio-label">
          <LockKeyhole size={14} aria-hidden="true" /> Private access
        </p>
        <h1>{title}</h1>
        {children}
      </div>
    </section>
  );
}
