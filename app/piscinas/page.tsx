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
import { galleryImages } from "@/data/gallery";
import { whatsappMessages } from "@/lib/whatsapp";
import { buildMetadata, serviceJsonLd } from "@/lib/seo";
import { getServiceBySlug } from "@/data/services";
import { JsonLd } from "@/components/shared/json-ld";

export const metadata: Metadata = buildMetadata({
  title: "Piscinas de Fibra e Alvenaria em Brusque - SC",
  description:
    "Piscinas de fibra e alvenaria sob medida em Brusque - SC. Projeto, execução e entrega com uma equipe especializada. Solicite um orçamento.",
  path: "/piscinas",
  keywords: ["piscinas em Brusque", "piscina de fibra", "piscinas SC"],
});

const tipos = [
  {
    title: "Piscinas de Fibra",
    icon: "Waves",
    description:
      "Modelos pré-moldados com instalação mais rápida, ideais para quem quer agilidade sem abrir mão do acabamento.",
    points: ["Instalação mais rápida", "Formatos padronizados", "Manutenção simplificada"],
  },
  {
    title: "Piscinas de Alvenaria",
    icon: "HardHat",
    description:
      "Projetos sob medida, com liberdade total de formato, tamanho e acabamento para o seu terreno.",
    points: ["Formato 100% personalizado", "Liberdade de tamanho", "Acabamentos exclusivos"],
  },
];

const beneficios = [
  "Valorização do imóvel",
  "Mais momentos de lazer em família",
  "Espaço para exercícios e bem-estar",
  "Ambiente para receber amigos e eventos",
];

export default function PiscinasPage() {
  const items = getCatalogItemsByCategory("piscinas");
  const gallery = galleryImages.filter((image) => image.category === "piscinas").slice(0, 6);
  const service = getServiceBySlug("piscinas");

  return (
    <>
      {service ? <JsonLd data={serviceJsonLd(service)} /> : null}
      <PageHeader
        eyebrow="Piscinas"
        title="A piscina certa para o seu espaço e seu estilo de vida"
        description="Trabalhamos com piscinas de fibra e de alvenaria, projetadas para durar e valorizar a sua casa."
        breadcrumbs={[{ label: "Piscinas" }]}
      />

      <section className="bg-white py-20 sm:py-24">
        <div className="container-site">
          <SectionHeading eyebrow="Tipos" title="Fibra ou alvenaria: qual combina com você?" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {tipos.map((tipo, index) => (
              <ScrollReveal key={tipo.title} delay={index * 0.05}>
                <div className="h-full rounded-2xl border border-border p-8">
                  <span className="mb-4 flex size-12 items-center justify-center rounded-full bg-pool-100 text-pool-700">
                    <Icon name={tipo.icon} className="size-6" aria-hidden="true" />
                  </span>
                  <h3 className="font-heading text-xl font-semibold text-ink-950">
                    {tipo.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-500">
                    {tipo.description}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {tipo.points.map((point) => (
                      <li key={point} className="flex items-center gap-2 text-sm text-ink-700">
                        <Icon name="CheckCircle2" className="size-4 text-pool-500" aria-hidden="true" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {items.length > 0 ? (
        <section className="bg-neutral-100 py-20 sm:py-24">
          <div className="container-site">
            <SectionHeading eyebrow="Modelos" title="Alguns dos modelos que trabalhamos" />
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((item) => (
                <ProductCard key={item.slug} item={item} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="bg-white py-20 sm:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-2 lg:items-center">
          <ScrollReveal direction="left">
            <SectionHeading eyebrow="Benefícios" title="Por que investir em uma piscina" />
            <ul className="mt-6 space-y-3">
              {beneficios.map((item) => (
                <li key={item} className="flex items-center gap-3 text-base text-ink-700">
                  <Icon name="CheckCircle2" className="size-5 text-pool-500" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </ScrollReveal>
          <ScrollReveal direction="right">
            <MediaPlaceholder
              media={{ alt: "Família aproveitando piscina residencial", placeholderIcon: "Waves", placeholderTone: "pool", image: "/images/piscina-de-fibra.jpg", video: "/videos/piscina-de-fibra.mp4" }}
              className="aspect-4/3 w-full"
            />
          </ScrollReveal>
        </div>
      </section>

      {gallery.length > 0 ? (
        <section className="bg-neutral-100 py-20 sm:py-24">
          <div className="container-site">
            <SectionHeading eyebrow="Galeria" title="Projetos de piscinas entregues" align="center" className="mx-auto" />
            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {gallery.map((image) => (
                <MediaPlaceholder key={image.id} media={image.media} className="aspect-square w-full" iconClassName="size-8" />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <Faq page="piscinas" />
      <FinalCta
        title="Vamos planejar a sua piscina?"
        description="Fale com a nossa equipe e receba uma proposta personalizada para o seu projeto."
        whatsappMessage={whatsappMessages.orcamento("uma piscina")}
      />
    </>
  );
}
