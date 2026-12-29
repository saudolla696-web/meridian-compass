import { ArrowUpRight, Check } from "lucide-react";
import type { PricingPackage } from "../../lib/pricing";

export function PricingPackageCard({
  pkg,
  id,
  recommendation,
}: {
  pkg: PricingPackage;
  id?: string;
  recommendation?: string;
}) {
  const [term, monthly] = pkg.sub.split(" + ");
  return (
    <div
      id={id}
      className="package-card scroll-mt-28 h-full surface-panel text-left"
      data-recommended={recommendation ? "" : undefined}
    >
      {recommendation && <span className="package-pick">{recommendation}</span>}
      <h3>{pkg.name}</h3>
      <p className="package-price">{pkg.price}</p>
      <p className="package-term">
        {term}
        {monthly && <strong> + {monthly}</strong>}
      </p>
      <p className="package-fit">{pkg.best}</p>
      <ul>
        {pkg.items.map((item) => (
          <li key={item}>
            <Check size={15} aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
      <a
        className="studio-link self-start"
        href={`https://wa.me/27658839408?text=${encodeURIComponent(
          `Hi Saud, I’m interested in ${pkg.name} (${pkg.price} ${pkg.sub}). Can we discuss the next steps?`,
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Enquire about ${pkg.name} on WhatsApp`}
      >
        Enquire on WhatsApp <ArrowUpRight size={17} aria-hidden="true" />
      </a>
    </div>
  );
}
