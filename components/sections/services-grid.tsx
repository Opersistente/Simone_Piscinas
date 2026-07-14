import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Icon } from "@/components/shared/icon";
import { MediaPlaceholder } from "@/components/shared/media-placeholder";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { services } from "@/data/services";

export function ServicesGrid() {
  return (
    <section className="bg-neutral-100 py-20 sm:py-24">
      <div className="container-site">
        <SectionHeading
          eyebrow="Nossos Serviços"
          title="Tudo para a sua área de lazer, em um só lugar"
          description="Da construção da piscina à manutenção contínua, cuidamos de cada etapa com uma equipe especializada."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <ScrollReveal key={service.slug} delay={index * 0.05}>
              <article className="flex h-full flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-border">
                <MediaPlaceholder
                  media={service.media}
                  className="aspect-[4/3] w-full rounded-none"
                />
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-heading text-xl font-semibold text-ink-950">
                    {service.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-500">
                    {service.shortDescription}
                  </p>
                  <Button
                    variant="outline"
                    className="mt-5 w-fit"
                    render={<Link href={service.href} />}
                  >
                    Saiba Mais
                    <Icon name="ArrowRight" data-icon="inline-end" aria-hidden="true" />
                  </Button>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
