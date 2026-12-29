import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Plus } from "lucide-react";
import type { ReactNode } from "react";
import { SERVICES } from "../../lib/site-content";

export function ServiceTopic({
  title,
  children,
  expanded = false,
}: {
  title: string;
  children: ReactNode;
  expanded?: boolean;
}) {
  return (
    <details className="service-topic" open={expanded}>
      <summary>
        <h2>{title}</h2>
        <Plus size={20} strokeWidth={1.6} aria-hidden="true" />
      </summary>
      <div>{children}</div>
    </details>
  );
}

export function ServiceCosts({
  service,
  children,
}: {
  service: (typeof SERVICES)[number]["to"];
  children: ReactNode;
}) {
  const { pricing } = SERVICES.find((item) => item.to === service)!;
  return (
    <div className="service-costs">
      <h2>
        <Link to="/pricing" hash={pricing}>
          What it costs <ArrowUpRight size={19} aria-hidden="true" />
        </Link>
      </h2>
      {children}
    </div>
  );
}
