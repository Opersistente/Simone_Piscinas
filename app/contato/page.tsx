import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { Icon } from "@/components/shared/icon";
import { ContactForm } from "@/components/contact/contact-form";
import { GoogleMapEmbed } from "@/components/contact/google-map-embed";
import { MediaPlaceholder } from "@/components/shared/media-placeholder";
import { WhatsAppCtaButton } from "@/components/shared/whatsapp-cta-button";
import { business } from "@/data/business";
import { whatsappMessages } from "@/lib/whatsapp";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contato",
  description:
    "Fale com a Simone Piscinas em Brusque - SC pelo WhatsApp, telefone ou visite nossa loja. Confira endereço, horário de funcionamento e mapa.",
  path: "/contato",
});

export default function ContatoPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contato"
        title="Vamos conversar sobre o seu projeto"
        description="Fale com a nossa equipe pelo WhatsApp, telefone ou preencha o formulário abaixo."
        breadcrumbs={[{ label: "Contato" }]}
      />

      <section className="bg-white py-20 sm:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div className="rounded-2xl border border-border p-6 sm:p-8">
            <h2 className="font-heading text-xl font-semibold text-ink-950">
              Envie sua mensagem
            </h2>
            <p className="mt-2 text-sm text-ink-500">
              Preencha os dados abaixo e sua mensagem será enviada diretamente
              para o nosso WhatsApp.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div className="rounded-2xl border border-border p-6 sm:p-8">
              <h2 className="font-heading text-xl font-semibold text-ink-950">
                Informações de Contato
              </h2>
              <ul className="mt-5 flex flex-col gap-4 text-sm text-ink-700">
                <li className="flex items-start gap-3">
                  <Icon name="MapPin" className="mt-0.5 size-4.5 shrink-0 text-pool-700" aria-hidden="true" />
                  <span>
                    {business.address.street}, {business.address.neighborhood}
                    <br />
                    {business.address.city} - {business.address.state}, {business.address.zip}
                    {business.address.reference ? (
                      <>
                        <br />
                        <span className="text-ink-500">{business.address.reference}</span>
                      </>
                    ) : null}
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Icon name="Phone" className="size-4.5 shrink-0 text-pool-700" aria-hidden="true" />
                  <a href={`tel:+${business.whatsappNumber}`} className="hover:text-pool-700">
                    {business.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Icon name="Clock" className="mt-0.5 size-4.5 shrink-0 text-pool-700" aria-hidden="true" />
                  <span className="flex flex-col gap-0.5">
                    {business.hours.map((row) => (
                      <span key={row.days}>
                        {row.days}: {row.hours}
                      </span>
                    ))}
                  </span>
                </li>
              </ul>
              <WhatsAppCtaButton message={whatsappMessages.contato} className="mt-6 w-full">
                Falar no WhatsApp
              </WhatsAppCtaButton>
            </div>
            <div className="h-72 overflow-hidden rounded-2xl border border-border">
              <GoogleMapEmbed />
            </div>
          </div>
        </div>

        <div className="container-site mt-12">
          <MediaPlaceholder
            media={{
              alt: "Recepção acolhedora da Simone Piscinas com vista para a piscina",
              placeholderIcon: "MessageCircle",
              placeholderTone: "pool",
              image: "/images/contato.jpg",
              video: "/videos/contato.mp4",
            }}
            className="aspect-21/9 w-full max-lg:aspect-16/9"
            iconClassName="size-10"
          />
        </div>
      </section>
    </>
  );
}
