import Link from "next/link";

import { Button } from "@/components/ui/button";
import { BackgroundVideo } from "@/components/shared/background-video";
import { WhatsAppCtaButton } from "@/components/shared/whatsapp-cta-button";
import { whatsappMessages } from "@/lib/whatsapp";

interface FinalCtaProps {
  title?: string;
  description?: string;
  whatsappMessage?: string;
}

export function FinalCta({
  title = "Pronto para transformar sua área de lazer?",
  description = "Fale agora com a nossa equipe e receba um atendimento personalizado para o seu projeto.",
  whatsappMessage = whatsappMessages.generic,
}: FinalCtaProps) {
  return (
    <section className="relative isolate overflow-hidden bg-pool-950 py-20 text-white sm:py-24">
      <BackgroundVideo
        src="/videos/cta-final.mp4"
        image="/images/cta-final.jpg"
        overlayClassName="bg-gradient-to-b from-pool-950/80 via-pool-950/70 to-pool-950/90"
      />
      <div className="container-site relative text-center">
        <h2 className="font-heading mx-auto max-w-2xl text-3xl font-semibold text-balance sm:text-4xl">
          {title}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-pretty text-white/70">{description}</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button variant="cta" size="xl" render={<Link href="/orcamento" />}>
            Solicitar Orçamento
          </Button>
          <WhatsAppCtaButton message={whatsappMessage} size="xl">
            Falar no WhatsApp
          </WhatsAppCtaButton>
        </div>
      </div>
    </section>
  );
}
