import type { PricingPackage } from "../../lib/pricing";

export function PricingPackageCard({ pkg }: { pkg: PricingPackage }) {
  return (
    <div className="h-full border border-white/10 bg-[#0c1a30] p-5 text-left sm:p-6">
      <h3 className="font-serif text-2xl text-ivory">{pkg.name}</h3>
      <p className="mt-3 font-serif text-3xl font-semibold leading-tight text-gold-soft">
        {pkg.price}
      </p>
      <p className="mt-1 text-base text-ivory/85 lg:min-h-10">{pkg.sub}</p>
      <ul className="mt-5 space-y-2 text-base leading-relaxed text-ivory/85 lg:text-sm">
        {pkg.items.map((item) => (
          <li key={item}>— {item}</li>
        ))}
      </ul>
      <p className="mt-5 text-sm leading-relaxed text-ivory/85">Best for: {pkg.best}</p>
    </div>
  );
}
