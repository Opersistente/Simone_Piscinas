import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Icon } from "@/components/shared/icon";
import { MediaPlaceholder } from "@/components/shared/media-placeholder";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { catalogCategories } from "@/data/products";

export function CatalogPreview() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="container-site">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Catálogo"
            title="Piscinas, spas, móveis, produtos e equipamentos"
            className="mb-0"
          />
          <Button variant="outline" render={<Link href="/produtos" />}>
            Ver Catálogo Completo
          </Button>
        </div>
        <MediaPlaceholder
          media={{
            alt: "Vista de uma piscina infinita com spa integrado e deck amplo",
            placeholderIcon: "Waves",
            placeholderTone: "pool",
            image: "/images/catalogo.jpg",
            video: "/videos/catalogo.mp4",
          }}
          className="mt-10 aspect-21/9 w-full max-lg:aspect-16/9"
          iconClassName="size-10"
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {catalogCategories.map((category, index) => (
            <ScrollReveal key={category.slug} delay={index * 0.04}>
              <Link
                href={`/produtos/${category.slug}`}
                className="group flex h-full flex-col items-center rounded-2xl border border-border p-6 text-center transition-colors hover:border-pool-500 hover:bg-pool-50"
              >
                <span className="mb-3 flex size-12 items-center justify-center rounded-full bg-pool-100 text-pool-700 transition-colors group-hover:bg-pool-700 group-hover:text-white">
                  <Icon name={category.icon} className="size-5" aria-hidden="true" />
                </span>
                <h3 className="font-heading text-sm font-semibold text-ink-950">
                  {category.title}
                </h3>
                <p className="mt-1 text-xs text-ink-500">{category.description}</p>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
