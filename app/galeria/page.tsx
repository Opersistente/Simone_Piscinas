import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { GalleryFilters } from "@/components/shared/gallery-filters";
import { MediaPlaceholder } from "@/components/shared/media-placeholder";
import { SectionHeading } from "@/components/shared/section-heading";
import { BeforeAfterGallery } from "@/components/sections/before-after-gallery";
import { FinalCta } from "@/components/sections/final-cta";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Galeria de Piscinas, Spas e Áreas de Lazer",
  description:
    "Confira fotos e comparações antes e depois de projetos de piscinas, spas e áreas de lazer da Simone Piscinas em Brusque - SC.",
  path: "/galeria",
});

export default function GaleriaPage() {
  return (
    <>
      <PageHeader
        eyebrow="Galeria"
        title="Projetos que já entregamos"
        description="Fotos e comparações de antes e depois de piscinas, spas e áreas de lazer."
        breadcrumbs={[{ label: "Galeria" }]}
      />
      <section className="bg-white py-16 sm:py-20">
        <div className="container-site">
          <GalleryFilters />
        </div>
      </section>

      <section className="bg-neutral-100 py-20 sm:py-24">
        <div className="container-site">
          <SectionHeading
            eyebrow="Em Vídeo"
            title="Reforma de piscina de alvenaria"
            description="Do abandono à água cristalina: veja em vídeo a transformação completa desta piscina de alvenaria."
            align="center"
            className="mx-auto"
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            <div className="relative">
              <MediaPlaceholder
                media={{
                  alt: "Piscina de alvenaria abandonada antes da reforma",
                  placeholderIcon: "HardHat",
                  placeholderTone: "ink",
                  image: "/images/antes.jpg",
                  video: "/videos/antes.mp4",
                }}
                className="aspect-4/3 w-full"
              />
              <span className="absolute top-4 left-4 rounded-full bg-ink-950/80 px-3 py-1 text-xs font-semibold tracking-wide text-white uppercase backdrop-blur-sm">
                Antes
              </span>
            </div>
            <div className="relative">
              <MediaPlaceholder
                media={{
                  alt: "Piscina de alvenaria com água cristalina após a reforma",
                  placeholderIcon: "Waves",
                  placeholderTone: "pool",
                  image: "/images/depois.jpg",
                  video: "/videos/depois.mp4",
                }}
                className="aspect-4/3 w-full"
              />
              <span className="absolute top-4 left-4 rounded-full bg-pool-700/90 px-3 py-1 text-xs font-semibold tracking-wide text-white uppercase backdrop-blur-sm">
                Depois
              </span>
            </div>
          </div>
        </div>
      </section>

      <BeforeAfterGallery />
      <FinalCta />
    </>
  );
}
