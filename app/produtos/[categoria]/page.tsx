import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PageHeader } from "@/components/shared/page-header";
import { CatalogFilters } from "@/components/product/catalog-filters";
import { catalogCategories } from "@/data/products";
import { buildMetadata } from "@/lib/seo";

interface CategoriaPageProps {
  params: Promise<{ categoria: string }>;
}

export function generateStaticParams() {
  return catalogCategories.map((category) => ({ categoria: category.slug }));
}

function getCategory(slug: string) {
  return catalogCategories.find((category) => category.slug === slug);
}

export async function generateMetadata({
  params,
}: CategoriaPageProps): Promise<Metadata> {
  const { categoria } = await params;
  const category = getCategory(categoria);
  if (!category) return {};

  return buildMetadata({
    title: category.title,
    description: category.description,
    path: `/produtos/${category.slug}`,
  });
}

export default async function CategoriaPage({ params }: CategoriaPageProps) {
  const { categoria } = await params;
  const category = getCategory(categoria);

  if (!category) notFound();

  return (
    <>
      <PageHeader
        eyebrow="Catálogo"
        title={category.title}
        description={category.description}
        breadcrumbs={[
          { label: "Produtos", href: "/produtos" },
          { label: category.title },
        ]}
      />
      <section className="bg-white py-16 sm:py-20">
        <div className="container-site">
          <CatalogFilters initialCategory={category.slug} />
        </div>
      </section>
    </>
  );
}
