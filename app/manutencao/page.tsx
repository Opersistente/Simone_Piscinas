import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { MediaPlaceholder } from "@/components/shared/media-placeholder";
import { Icon } from "@/components/shared/icon";
import { Faq } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";
import { getServiceBySlug } from "@/data/services";
import { whatsappMessages } from "@/lib/whatsapp";
import { buildMetadata, serviceJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/shared/json-ld";

export const metadata: Metadata = buildMetadata({
  title: "Manutenção de Piscinas em Brusque - SC",
  description:
    "Manutenção preventiva e assistência técnica para piscinas, spas e banheiras em Brusque - SC. Bombas, filtros, aquecedores e mais.",
  path: "/manutencao",
  keywords: ["manutenção de piscinas"],
});

const planos = [
  {
    icon: "Calendar",
    title: "Manutenção Preventiva",
    description: "Visitas periódicas para revisar equipamentos e a qualidade da água antes que problemas apareçam.",
  },
  {
    icon: "LifeBuoy",
    title: "Assistência Técnica",
    description: "Atendimento sob demanda para bombas, filtros, aquecedores e demais equipamentos.",
  },
  {
    icon: "PackageCheck",
    title: "Reposição de Peças",
    description: "Peças e equipamentos de marcas reconhecidas para manter tudo funcionando.",
  },
];

export default function ManutencaoPage() {
  const service = getServiceBySlug("manutencao");

  return (
    <>
      {service ? <JsonLd data={serviceJsonLd(service)} /> : null}
      <PageHeader
        eyebrow="Manutenção"
        title="Sua piscina sempre pronta para uso"
        description="Planos de manutenção preventiva e assistência técnica especializada, para piscinas de qualquer construtora ou fabricante."
        breadcrumbs={[{ label: "Manutenção" }]}
      />

      <section className="bg-white py-20 sm:py-24">
        <div className="container-site">
          <SectionHeading eyebrow="Como Ajudamos" title="Cuidado contínuo para a sua piscina ou spa" align="center" className="mx-auto" />
          <div className="mt-12 grid gap-5 sm:grid-cols-3">
            {planos.map((item, index) => (
              <ScrollReveal key={item.title} delay={index * 0.05}>
                <div className="h-full rounded-2xl border border-border p-6 text-center">
                  <span className="mx-auto mb-3 flex size-11 items-center justify-center rounded-full bg-pool-100 text-pool-700">
                    <Icon name={item.icon} className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-heading text-lg font-semibold text-ink-950">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-500">{item.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-neutral-100 py-20 sm:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-2 lg:items-center">
          <ScrollReveal direction="left">
            <SectionHeading
              eyebrow="Assistência Técnica"
              title="Não construímos sua piscina? Sem problema."
              description="Nossa equipe realiza manutenção preventiva e assistência técnica em piscinas de qualquer construtora ou fabricante."
            />
          </ScrollReveal>
          <ScrollReveal direction="right">
            <MediaPlaceholder
              media={{ alt: "Técnico realizando manutenção em equipamento de piscina", placeholderIcon: "Wrench", placeholderTone: "ink", image: "/images/manutencao.jpg", video: "/videos/manutencao.mp4" }}
              className="aspect-4/3 w-full"
            />
          </ScrollReveal>
        </div>
      </section>

      <Faq page="piscinas" />
      <FinalCta
        title="Precisa de manutenção ou assistência técnica?"
        description="Fale com a nossa equipe e agende uma visita."
        whatsappMessage={whatsappMessages.servico("manutenção de piscina")}
      />
    </>
  );
}
