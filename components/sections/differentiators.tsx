import { Icon } from "@/components/shared/icon";
import { MediaPlaceholder } from "@/components/shared/media-placeholder";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { differentiators } from "@/data/differentiators";

export function Differentiators() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="container-site">
        <SectionHeading
          eyebrow="Por que a Simone Piscinas"
          title="Feito para durar, pensado para você"
        />
        <div className="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch lg:gap-10">
          <ScrollReveal direction="left">
            <MediaPlaceholder
              media={{
                alt: "Detalhe do acabamento e da iluminação de uma piscina da Simone Piscinas",
                placeholderIcon: "Sparkles",
                placeholderTone: "ink",
                image: "/images/diferenciais.jpg",
                video: "/videos/diferenciais.mp4",
              }}
              className="aspect-4/3 w-full lg:aspect-auto lg:h-full lg:min-h-[420px]"
            />
          </ScrollReveal>
          <div className="grid gap-5 sm:grid-cols-2">
            {differentiators.map((item, index) => (
              <ScrollReveal key={item.slug} delay={index * 0.05}>
                <div className="h-full rounded-2xl border border-border p-6 transition-colors hover:border-pool-300">
                  <span className="mb-4 flex size-11 items-center justify-center rounded-full bg-pool-100 text-pool-700">
                    <Icon name={item.icon} className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-heading text-lg font-semibold text-ink-950">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-500">
                    {item.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
