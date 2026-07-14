import type { Metadata } from "next";

import { Hero } from "@/components/sections/hero";
import { Differentiators } from "@/components/sections/differentiators";
import { ServicesGrid } from "@/components/sections/services-grid";
import { CatalogPreview } from "@/components/sections/catalog-preview";
import { BeforeAfterGallery } from "@/components/sections/before-after-gallery";
import { Testimonials } from "@/components/sections/testimonials";
import { ProcessSteps } from "@/components/sections/process-steps";
import { BrandsMarquee } from "@/components/sections/brands-marquee";
import { BlogPreview } from "@/components/sections/blog-preview";
import { Faq } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";
import { buildMetadata } from "@/lib/seo";
import { SITE_KEYWORDS } from "@/lib/constants";

export const metadata: Metadata = buildMetadata({
  title: "Simone Piscinas | Piscinas, Spas e Área de Lazer em Brusque - SC",
  description:
    "Simone Piscinas: equipe com mais de 25 anos de experiência construindo piscinas de fibra e alvenaria, spas, banheiras e áreas de lazer em Brusque - SC. Solicite um orçamento pelo WhatsApp.",
  path: "/",
  keywords: SITE_KEYWORDS,
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <Differentiators />
      <ServicesGrid />
      <CatalogPreview />
      <BeforeAfterGallery />
      <Testimonials />
      <ProcessSteps />
      <BrandsMarquee />
      <BlogPreview />
      <Faq page="home" />
      <FinalCta />
    </>
  );
}
