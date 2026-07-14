import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { Icon } from "@/components/shared/icon";
import { QuoteForm } from "@/components/contact/quote-form";
import { WhatsAppCtaButton } from "@/components/shared/whatsapp-cta-button";
import { processSteps } from "@/data/process-steps";
import { whatsappMessages } from "@/lib/whatsapp";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Solicitar Orçamento",
  description:
    "Solicite um orçamento de piscina, spa, banheira, tratamento de água ou manutenção com a Simone Piscinas em Brusque - SC.",
  path: "/orcamento",
});

export default function OrcamentoPage() {
  return (
    <>
      <PageHeader
        eyebrow="Orçamento"
        title="Receba uma proposta sob medida para o seu projeto"
        description="Preencha o formulário com os detalhes do seu espaço e a nossa equipe entrará em contato pelo WhatsApp."
        breadcrumbs={[{ label: "Orçamento" }]}
      />

      <section className="bg-white py-20 sm:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div className="rounded-2xl border border-border p-6 sm:p-8">
            <QuoteForm />
          </div>

          <div className="flex flex-col gap-6">
            <div className="rounded-2xl bg-pool-950 p-6 text-white sm:p-8">
              <h2 className="font-heading text-xl font-semibold">Como funciona</h2>
              <ol className="mt-5 flex flex-col gap-4">
                {processSteps.slice(0, 3).map((step) => (
                  <li key={step.step} className="flex items-start gap-3">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-amber-400">
                      <Icon name={step.icon} className="size-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-heading text-sm font-semibold">{step.title}</p>
                      <p className="mt-0.5 text-sm text-white/60">{step.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-2xl border border-border p-6 sm:p-8">
              <h2 className="font-heading text-lg font-semibold text-ink-950">
                Prefere falar direto?
              </h2>
              <p className="mt-2 text-sm text-ink-500">
                Você também pode chamar a nossa equipe diretamente no WhatsApp.
              </p>
              <WhatsAppCtaButton message={whatsappMessages.orcamento()} className="mt-5 w-full">
                Falar no WhatsApp
              </WhatsAppCtaButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
