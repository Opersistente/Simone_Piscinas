"use client";

import { useState } from "react";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProductCard } from "@/components/product/product-card";
import { catalogCategories, catalogItems } from "@/data/products";
import type { CatalogCategorySlug } from "@/types/product";

interface CatalogFiltersProps {
  initialCategory?: CatalogCategorySlug | "all";
}

export function CatalogFilters({ initialCategory = "all" }: CatalogFiltersProps) {
  const [active, setActive] = useState<CatalogCategorySlug | "all">(initialCategory);

  const filtered =
    active === "all"
      ? catalogItems
      : catalogItems.filter((item) => item.category === active);

  return (
    <div>
      <Tabs
        value={active}
        onValueChange={(value) => setActive(value as CatalogCategorySlug | "all")}
      >
        <TabsList className="h-auto flex-wrap gap-1 bg-neutral-100 p-1.5">
          <TabsTrigger value="all">Todos</TabsTrigger>
          {catalogCategories.map((category) => (
            <TabsTrigger key={category.slug} value={category.slug}>
              {category.title}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {filtered.length > 0 ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <ProductCard key={item.slug} item={item} />
          ))}
        </div>
      ) : (
        <p className="mt-8 text-sm text-ink-500">
          Nenhum item encontrado nesta categoria no momento.
        </p>
      )}
    </div>
  );
}
