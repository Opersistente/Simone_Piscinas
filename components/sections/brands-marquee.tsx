import { brands } from "@/data/brands";

export function BrandsMarquee() {
  return (
    <section className="border-y border-border bg-neutral-100 py-12">
      <div className="container-site">
        <p className="text-center text-xs font-semibold tracking-[0.2em] text-ink-500 uppercase">
          Marcas Parceiras
        </p>
      </div>
      <div className="mt-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="animate-marquee flex w-max gap-16 px-8">
          {[...brands, ...brands].map((brand, index) => (
            <span
              key={`${brand.name}-${index}`}
              className="font-heading text-2xl font-semibold whitespace-nowrap text-ink-950/25"
            >
              {brand.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
