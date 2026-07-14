import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { MediaPlaceholder } from "@/components/shared/media-placeholder";
import { Icon } from "@/components/shared/icon";
import { ProductCard } from "@/components/product/product-card";
import { Faq } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";
import { getCatalogItemsByCategory } from "@/data/products";
import { whatsappMessages } from "@/lib/whatsapp";
import { buildMetadata, serviceJsonLd } from "@/lib/seo";
import { getServiceBySlug } from "@/data/services";
import { JsonLd } from "@/components/shared/json-ld";

export const metadata: Metadata = buildMetadata({
  title: "Spas e Banheiras de Hidromassagem em Brusque - SC",
  description:
    "Spas e banheiras de hidromassagem em Brusque - SC, com instalação completa e acabamento premium. Solicite um orçamento.",
  path: "/spas",
  keywords: ["spa Brusque"],
});

const instalacao = [
  {
    icon: "MapPin",
    title: "Avaliação do Local",
    description: "Verificamos o espaço, a estrutura e o ponto elétrico ideal.",
  },
  {
    icon: "Settings2",
    title: "Instalação Técnica",
    description: "Montagem, ligação elétrica e testes de hidromassagem.",
  },
  {
    icon: "LifeBuoy",
    title: "Orientação de Uso",
    description: "Explicamos a manutenção e o tratamento ideal da água.",
  },
];

const capacidades = [
  { label: "2 lugares", description: "Ideal para casais, em espaços compactos." },
  { label: "4 a 6 lugares", description: "Perfeito para famílias e reuniões pequenas." },
  { label: "6+ lugares", description: "Para quem recebe amigos com frequência." },
];

export default function SpasPage() {
  const items = getCatalogItemsByCategory("spas");
  const service = getServiceBySlug("spas");

  return (
    <>
      {service ? <JsonLd data={serviceJsonLd(service)} /> : null}
      <PageHeader
        eyebrow="Spas"
        title="Um refúgio de bem-estar na sua área de lazer"
        description="Spas e banheiras de hidromassagem com instalação completa e acabamento premium."
        breadcrumbs={[{ label: "Spas" }]}
      />

      {items.length > 0 ? (
        <section className="bg-white py-20 sm:py-24">
          <div className="container-site">
            <SectionHeading eyebrow="Modelos" title="Modelos de spas e banheiras" />
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((item) => (
                <ProductCard key={item.slug} item={item} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="bg-neutral-100 py-20 sm:py-24">
        <div className="container-site">
          <SectionHeading eyebrow="Capacidade" title="Encontre o tamanho ideal para o seu espaço" align="center" className="mx-auto" />
          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {capacidades.map((item, index) => (
              <ScrollReveal key={item.label} delay={index * 0.05}>
                <div className="h-full rounded-2xl bg-white p-6 text-center ring-1 ring-border">
                  <span className="mx-auto mb-3 flex size-11 items-center justify-center rounded-full bg-amber-100 text-amber-600">
                    <Icon name="Users" className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-heading text-lg font-semibold text-ink-950">{item.label}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-500">{item.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-2 lg:items-center">
          <ScrollReveal direction="left">
            <MediaPlaceholder
              media={{ alt: "Spa com hidromassagem instalado em área externa", placeholderIcon: "Sparkles", placeholderTone: "amber", image: "/images/spas.jpg" }}
              className="aspect-4/3 w-full"
            />
          </ScrollReveal>
          <ScrollReveal direction="right">
            <SectionHeading eyebrow="Instalação" title="Como funciona a instalação do seu spa" />
            <ul className="mt-6 space-y-5">
              {instalacao.map((step) => (
                <li key={step.title} className="flex items-start gap-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-pool-100 text-pool-700">
                    <Icon name={step.icon} className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-heading text-base font-semibold text-ink-950">{step.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-500">{step.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </ScrollReveal>
        </div>
      </section>

      <Faq page="spas" />
      <FinalCta
        title="Pronto para relaxar no seu próprio spa?"
        description="Fale com a nossa equipe e descubra o modelo ideal para o seu espaço."
        whatsappMessage={whatsappMessages.orcamento("um spa")}
      />
    </>
  );
}
