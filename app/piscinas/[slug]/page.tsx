import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PageHeader } from "@/components/shared/page-header";
import { MediaPlaceholder } from "@/components/shared/media-placeholder";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { WhatsAppCtaButton } from "@/components/shared/whatsapp-cta-button";
import { Faq } from "@/components/sections/faq";
import { catalogItems, getCatalogItemsByCategory } from "@/data/products";
import { whatsappMessages } from "@/lib/whatsapp";
import { buildMetadata } from "@/lib/seo";

interface PiscinaDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getCatalogItemsByCategory("piscinas").map((item) => ({ slug: item.slug }));
}

function getItem(slug: string) {
  return catalogItems.find((item) => item.category === "piscinas" && item.slug === slug);
}

export async function generateMetadata({
  params,
}: PiscinaDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = getItem(slug);
  if (!item) return {};

  return buildMetadata({
    title: item.name,
    description: item.shortDescription,
    path: `/piscinas/${item.slug}`,
  });
}

export default async function PiscinaDetailPage({ params }: PiscinaDetailPageProps) {
  const { slug } = await params;
  const item = getItem(slug);

  if (!item) notFound();

  return (
    <>
      <PageHeader
        eyebrow={item.subcategory ?? "Piscinas"}
        title={item.name}
        description={item.shortDescription}
        breadcrumbs={[{ label: "Piscinas", href: "/piscinas" }, { label: item.name }]}
      />

      <section className="bg-white py-20 sm:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-2 lg:items-center">
          <ScrollReveal direction="left">
            <MediaPlaceholder media={item.media} className="aspect-4/3 w-full" />
          </ScrollReveal>
          <ScrollReveal direction="right">
            <p className="text-base leading-relaxed text-ink-500">
              Fale com a nossa equipe para receber mais detalhes sobre
              dimensões, prazos e valores deste modelo, com um atendimento
              personalizado para o seu projeto.
            </p>
            <WhatsAppCtaButton
              message={whatsappMessages.produto(item.name)}
              size="xl"
              className="mt-6"
            >
              Consultar Disponibilidade
            </WhatsAppCtaButton>
          </ScrollReveal>
        </div>
      </section>

      <Faq page="piscinas" />
    </>
  );
}
