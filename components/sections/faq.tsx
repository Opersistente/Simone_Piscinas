import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { JsonLd } from "@/components/shared/json-ld";
import { MediaPlaceholder } from "@/components/shared/media-placeholder";
import { SectionHeading } from "@/components/shared/section-heading";
import { getFaqByPage } from "@/data/faq";
import { faqJsonLd } from "@/lib/seo";
import type { FaqItem } from "@/types/business";

interface FaqProps {
  page?: FaqItem["page"];
  className?: string;
}

export function Faq({ page = "home", className }: FaqProps) {
  const items = getFaqByPage(page);

  if (items.length === 0) return null;

  return (
    <section className={className ?? "bg-neutral-100 py-20 sm:py-24"}>
      <div className="container-site grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-14">
        <MediaPlaceholder
          media={{
            alt: "Sala com vista para a piscina ao entardecer",
            placeholderIcon: "HelpCircle",
            placeholderTone: "ink",
            image: "/images/faq.jpg",
            video: "/videos/faq.mp4",
          }}
          className="aspect-4/3 w-full lg:aspect-auto lg:h-full lg:min-h-[380px]"
        />
        <div>
          <JsonLd data={faqJsonLd(items)} />
          <SectionHeading eyebrow="Perguntas Frequentes" title="Tire suas dúvidas" />
          <Accordion className="mt-8">
            {items.map((item, index) => (
              <AccordionItem key={item.question} value={index}>
                <AccordionTrigger className="font-heading text-left text-base">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-ink-500">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
