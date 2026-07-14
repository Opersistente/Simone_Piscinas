import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { CatalogFilters } from "@/components/product/catalog-filters";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Catálogo de Produtos para Piscinas",
  description:
    "Piscinas, spas, móveis, produtos químicos e equipamentos para sua área de lazer. Confira o catálogo da Simone Piscinas em Brusque - SC.",
  path: "/produtos",
  keywords: ["loja de piscinas", "produtos para piscinas"],
});

export default function ProdutosPage() {
  return (
    <>
      <PageHeader
        eyebrow="Catálogo"
        title="Piscinas, spas, móveis, produtos e equipamentos"
        description="Filtre por categoria e encontre o que você precisa para a sua área de lazer."
        breadcrumbs={[{ label: "Produtos" }]}
      />
      <section className="bg-white py-16 sm:py-20">
        <div className="container-site">
          <CatalogFilters />
        </div>
      </section>
    </>
  );
}
