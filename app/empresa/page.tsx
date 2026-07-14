import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { MediaPlaceholder } from "@/components/shared/media-placeholder";
import { Icon } from "@/components/shared/icon";
import { Differentiators } from "@/components/sections/differentiators";
import { BrandsMarquee } from "@/components/sections/brands-marquee";
import { FinalCta } from "@/components/sections/final-cta";
import { business } from "@/data/business";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Sobre a Empresa",
  description:
    "Conheça a história, a missão e os valores da Simone Piscinas: equipe com mais de 25 anos de experiência construindo piscinas, spas e áreas de lazer em Brusque - SC.",
  path: "/empresa",
});

const values = [
  {
    icon: "ShieldCheck",
    title: "Qualidade",
    description:
      "Materiais e processos escolhidos para durar, sem atalhos que comprometam o resultado.",
  },
  {
    icon: "MessageCircle",
    title: "Confiança",
    description:
      "Relações duradouras com clientes que voltam para novos projetos e indicam a próxima geração.",
  },
  {
    icon: "Award",
    title: "Compromisso",
    description:
      "Prazos e orçamentos claros, acompanhados de perto do início ao fim de cada obra.",
  },
  {
    icon: "Sparkles",
    title: "Cuidado no Detalhe",
    description:
      "Da escolha do acabamento ao teste final da água, atenção em cada etapa do projeto.",
  },
];

const teamHighlights = [
  {
    icon: "HardHat",
    title: "Equipe de Instalação",
    description: "Profissionais experientes em piscinas de fibra e alvenaria.",
  },
  {
    icon: "Droplets",
    title: "Especialistas em Água",
    description: "Time dedicado ao tratamento e equilíbrio químico da água.",
  },
  {
    icon: "LifeBuoy",
    title: "Suporte e Assistência",
    description: "Atendimento contínuo após a entrega do seu projeto.",
  },
];

export default function EmpresaPage() {
  return (
    <>
      <PageHeader
        eyebrow="Empresa"
        title="25 anos de experiência transformando quintais em Brusque - SC"
        description="A Simone Piscinas nasceu para tornar a construção de piscinas, spas e áreas de lazer uma experiência tranquila, do primeiro contato à entrega final."
        breadcrumbs={[{ label: "Empresa" }]}
      />

      <section className="bg-white py-20 sm:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-2 lg:items-center">
          <ScrollReveal direction="left">
            <SectionHeading
              eyebrow="Nossa História"
              title="Uma trajetória dedicada à água, ao lazer e ao bem-estar"
            />
            <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-500">
              <p>
                A Simone Piscinas nasceu em {business.foundedYear} em Brusque
                - SC, mas carrega mais de {business.yearsOfExperience} anos de
                experiência da nossa equipe no setor de piscinas, spas e área
                de lazer. Desde a fundação, construímos piscinas de fibra e
                alvenaria, instalamos spas e banheiras, e cuidamos da
                manutenção de projetos residenciais em toda a região.
              </p>
              <p>
                Ao longo desse tempo, reunimos uma equipe especializada em
                cada etapa do processo — projeto, execução, tratamento de
                água e assistência técnica — para que cada cliente tenha um
                único ponto de contato do início ao fim.
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal direction="right">
            <MediaPlaceholder
              media={{
                alt: "Apresentação de projetos da Simone Piscinas em nosso showroom",
                placeholderIcon: "HardHat",
                placeholderTone: "pool",
                image: "/images/pagina-empresa.jpg",
                video: "/videos/pagina-empresa.mp4",
              }}
              className="aspect-[4/3] w-full"
              mediaClassName="object-[50%_20%] scale-150"
            />
          </ScrollReveal>
        </div>
      </section>

      <section className="bg-neutral-100 py-20 sm:py-24">
        <div className="container-site">
          <SectionHeading
            eyebrow="Missão e Valores"
            title="O que guia cada projeto que entregamos"
            align="center"
            className="mx-auto"
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <ScrollReveal key={value.title} delay={index * 0.05}>
                <div className="h-full rounded-2xl bg-white p-6 ring-1 ring-border">
                  <span className="mb-4 flex size-11 items-center justify-center rounded-full bg-amber-100 text-amber-600">
                    <Icon name={value.icon} className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-heading text-lg font-semibold text-ink-950">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-500">
                    {value.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="container-site">
          <SectionHeading
            eyebrow="Nossa Equipe"
            title="Especialistas dedicados a cada etapa do seu projeto"
            align="center"
            className="mx-auto"
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-3">
            {teamHighlights.map((item, index) => (
              <ScrollReveal key={item.title} delay={index * 0.05}>
                <div className="h-full rounded-2xl border border-border p-6 text-center">
                  <span className="mx-auto mb-4 flex size-11 items-center justify-center rounded-full bg-pool-100 text-pool-700">
                    <Icon name={item.icon} className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-heading text-lg font-semibold text-ink-950">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-500">
                    {item.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <Differentiators />
      <BrandsMarquee />
      <FinalCta />
    </>
  );
}
