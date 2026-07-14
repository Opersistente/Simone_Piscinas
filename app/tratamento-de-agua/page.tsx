import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { MediaPlaceholder } from "@/components/shared/media-placeholder";
import { Icon } from "@/components/shared/icon";
import { ProductCard } from "@/components/product/product-card";
import { Faq } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";
import { catalogItems } from "@/data/products";
import { getServiceBySlug } from "@/data/services";
import { whatsappMessages } from "@/lib/whatsapp";
import { buildMetadata, serviceJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/shared/json-ld";

export const metadata: Metadata = buildMetadata({
  title: "Tratamento de Água para Piscinas em Brusque - SC",
  description:
    "Análise, equilíbrio químico e sistemas de filtragem para manter a água da sua piscina sempre cristalina. Atendimento em Brusque - SC.",
  path: "/tratamento-de-agua",
  keywords: ["tratamento de piscinas"],
});

const etapas = [
  {
    icon: "FlaskConical",
    title: "Análise da Água",
    description: "Medimos pH, cloro e alcalinidade para identificar o que precisa de ajuste.",
  },
  {
    icon: "Beaker",
    title: "Equilíbrio Químico",
    description: "Indicamos os produtos certos, na dosagem certa, para a sua piscina.",
  },
  {
    icon: "Settings2",
    title: "Filtragem e Automação",
    description: "Avaliamos bombas e filtros para manter a circulação ideal da água.",
  },
];

export default function TratamentoDeAguaPage() {
  const products = catalogItems.filter((item) =>
    ["cloro-granulado", "kit-teste-agua"].includes(item.slug)
  );
  const service = getServiceBySlug("tratamento-de-agua");

  return (
    <>
      {service ? <JsonLd data={serviceJsonLd(service)} /> : null}
      <PageHeader
        eyebrow="Tratamento de Água"
        title="Água sempre limpa, cristalina e segura"
        description="Da análise ao equilíbrio químico, cuidamos da água da sua piscina ou spa com orientação especializada."
        breadcrumbs={[{ label: "Tratamento de Água" }]}
      />

      <section className="bg-white py-20 sm:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-2 lg:items-center">
          <ScrollReveal direction="left">
            <MediaPlaceholder
              media={{ alt: "Água cristalina de piscina tratada", placeholderIcon: "Droplets", placeholderTone: "pool", image: "/images/tratamento-de-agua.jpg", video: "/videos/tratamento-de-agua.mp4" }}
              className="aspect-4/3 w-full"
            />
          </ScrollReveal>
          <ScrollReveal direction="right">
            <SectionHeading eyebrow="Como Trabalhamos" title="Um processo simples para manter sua água sempre pronta para uso" />
            <ul className="mt-6 space-y-5">
              {etapas.map((etapa) => (
                <li key={etapa.title} className="flex items-start gap-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-pool-100 text-pool-700">
                    <Icon name={etapa.icon} className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-heading text-base font-semibold text-ink-950">{etapa.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-500">{etapa.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </ScrollReveal>
        </div>
      </section>

      {products.length > 0 ? (
        <section className="bg-neutral-100 py-20 sm:py-24">
          <div className="container-site">
            <SectionHeading eyebrow="Produtos" title="Itens essenciais para o tratamento da água" />
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((item) => (
                <ProductCard key={item.slug} item={item} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <Faq page="produtos" />
      <FinalCta
        title="Precisa de ajuda com a água da sua piscina?"
        description="Fale com a nossa equipe e receba orientação especializada."
        whatsappMessage={whatsappMessages.servico("tratamento de água")}
      />
    </>
  );
}
