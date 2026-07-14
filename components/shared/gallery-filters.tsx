"use client";

import { useState } from "react";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MediaPlaceholder } from "@/components/shared/media-placeholder";
import { galleryImages } from "@/data/gallery";
import type { GalleryImage } from "@/types/product";

const categories: { slug: GalleryImage["category"] | "all"; label: string }[] = [
  { slug: "all", label: "Todos" },
  { slug: "piscinas", label: "Piscinas" },
  { slug: "spas", label: "Spas" },
  { slug: "banheiras", label: "Banheiras" },
  { slug: "area-de-lazer", label: "Área de Lazer" },
];

export function GalleryFilters() {
  const [active, setActive] = useState<GalleryImage["category"] | "all">("all");

  const filtered =
    active === "all"
      ? galleryImages
      : galleryImages.filter((image) => image.category === active);

  return (
    <div>
      <Tabs
        value={active}
        onValueChange={(value) => setActive(value as GalleryImage["category"] | "all")}
      >
        <TabsList className="h-auto flex-wrap gap-1 bg-neutral-100 p-1.5">
          {categories.map((category) => (
            <TabsTrigger key={category.slug} value={category.slug}>
              {category.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {filtered.map((image) => (
          <MediaPlaceholder
            key={image.id}
            media={image.media}
            className="aspect-square w-full"
            iconClassName="size-8"
          />
        ))}
      </div>
    </div>
  );
}
