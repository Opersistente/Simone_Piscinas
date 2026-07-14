"use client";

import { ReactCompareSlider } from "react-compare-slider";

import { MediaPlaceholder } from "@/components/shared/media-placeholder";
import { SectionHeading } from "@/components/shared/section-heading";
import { beforeAfterItems } from "@/data/gallery";

export function BeforeAfterGallery() {
  return (
    <section className="bg-neutral-100 py-20 sm:py-24">
      <div className="container-site">
        <SectionHeading
          eyebrow="Antes e Depois"
          title="Veja a transformação de perto"
          description="Arraste o controle para comparar o antes e o depois de alguns dos nossos projetos."
          align="center"
          className="mx-auto"
        />
        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {beforeAfterItems.map((item) => (
            <div
              key={item.id}
              className="overflow-hidden rounded-2xl border border-border bg-white"
            >
              <ReactCompareSlider
                className="aspect-4/3"
                itemOne={
                  <MediaPlaceholder
                    media={item.before}
                    className="h-full w-full rounded-none"
                    iconClassName="size-10"
                  />
                }
                itemTwo={
                  <MediaPlaceholder
                    media={item.after}
                    className="h-full w-full rounded-none"
                    iconClassName="size-10"
                  />
                }
              />
              <div className="p-5">
                <h3 className="font-heading text-base font-semibold text-ink-950">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-ink-500">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
