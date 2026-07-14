import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Icon } from "@/components/shared/icon";
import { WhatsAppCtaButton } from "@/components/shared/whatsapp-cta-button";
import { BackgroundVideo } from "@/components/shared/background-video";
import { business } from "@/data/business";
import { whatsappMessages } from "@/lib/whatsapp";

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[86vh] items-center overflow-hidden bg-pool-950 text-white sm:min-h-[92vh]">
      <BackgroundVideo
        src="/videos/home.mp4"
        image="/images/home.jpg"
        eager
        overlayClassName="bg-gradient-to-r from-pool-950/90 via-pool-950/55 to-pool-950/20 sm:from-pool-950/85 sm:via-pool-950/40 sm:to-transparent"
      />

      <div className="container-site relative py-24 sm:py-28">
        <div className="max-w-xl">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-white backdrop-blur-sm">
            <Icon name="Award" className="size-3.5 text-amber-400" aria-hidden="true" />
            Mais de {business.yearsOfExperience} anos de experiência em {business.address.city} - {business.address.state}
          </span>
          <h1 className="font-heading text-4xl leading-[1.05] font-semibold text-balance sm:text-5xl lg:text-6xl">
            Transformamos seu quintal no espaço mais desejado da sua casa.
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-pretty text-white/80">
            Piscinas, spas e áreas de lazer projetadas sob medida, com o
            cuidado de uma equipe especializada do início ao fim da obra.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button variant="cta" size="xl" render={<Link href="/orcamento" />}>
              Solicitar Orçamento
            </Button>
            <WhatsAppCtaButton
              message={whatsappMessages.generic}
              size="xl"
              variant="outline"
              className="border-white/30 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 hover:text-white"
            >
              Falar no WhatsApp
            </WhatsAppCtaButton>
          </div>
        </div>
      </div>
    </section>
  );
}
