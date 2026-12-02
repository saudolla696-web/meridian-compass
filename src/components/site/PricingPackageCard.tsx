import type { PricingPackage } from "../../lib/pricing";

export function PricingPackageCard({ pkg }: { pkg: PricingPackage }) {
  return (
    <div className="h-full border border-white/10 bg-[#0c1a30] p-6 text-left">
      <h3 className="font-serif text-2xl text-ivory">{pkg.name}</h3>
      <p className="mt-4 font-serif text-2xl text-gold">{pkg.price}</p>
      <p className="mt-1 min-h-10 text-sm text-ivory/60">{pkg.sub}</p>
      <ul className="mt-6 space-y-2 text-sm font-light text-ivory/70">
        {pkg.items.map((item) => (
          <li key={item}>— {item}</li>
        ))}
      </ul>
      <p className="mt-6 text-xs leading-relaxed text-ivory/55">Best for: {pkg.best}</p>
    </div>
  );
}
