import Link from "next/link";

import { Icon } from "@/components/shared/icon";
import { FacebookIcon, InstagramIcon, YoutubeIcon } from "@/components/shared/social-icons";
import { GoogleMapEmbed } from "@/components/contact/google-map-embed";
import { business } from "@/data/business";
import { services } from "@/data/services";
import { footerNav } from "@/data/nav";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-pool-950 text-white">
      <div className="container-site grid gap-12 py-16 lg:grid-cols-[1.3fr_1fr_1fr_1.4fr]">
        <div className="flex flex-col gap-4">
          <Link href="/" className="font-heading flex items-center gap-2 text-xl font-semibold text-white">
            <span className="flex size-9 items-center justify-center rounded-full bg-white/10">
              <Icon name="Waves" className="size-5" aria-hidden="true" />
            </span>
            {business.name}
          </Link>
          <p className="max-w-xs text-sm leading-relaxed text-white/60">
            {business.tagline} Equipe com mais de {business.yearsOfExperience}{" "}
            anos de experiência criando piscinas, spas e áreas de lazer sob
            medida em Brusque - SC.
          </p>
          {business.social.instagram ? (
            <div className="flex items-center gap-3 pt-2">
              <a
                href={business.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram da Simone Piscinas"
                className="flex size-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-amber-500 hover:text-ink-950"
              >
                <InstagramIcon className="size-4.5" aria-hidden="true" />
              </a>
              {business.social.facebook ? (
                <a
                  href={business.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook da Simone Piscinas"
                  className="flex size-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-amber-500 hover:text-ink-950"
                >
                  <FacebookIcon className="size-4.5" aria-hidden="true" />
                </a>
              ) : null}
              {business.social.youtube ? (
                <a
                  href={business.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube da Simone Piscinas"
                  className="flex size-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-amber-500 hover:text-ink-950"
                >
                  <YoutubeIcon className="size-4.5" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          ) : null}
        </div>

        <div>
          <h3 className="font-heading mb-4 text-sm font-semibold tracking-wide text-white/90 uppercase">
            Links Rápidos
          </h3>
          <ul className="flex flex-col gap-2.5 text-sm text-white/60">
            {footerNav.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="transition-colors hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-heading mb-4 text-sm font-semibold tracking-wide text-white/90 uppercase">
            Serviços
          </h3>
          <ul className="flex flex-col gap-2.5 text-sm text-white/60">
            {services.map((service) => (
              <li key={service.slug}>
                <Link href={service.href} className="transition-colors hover:text-white">
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="font-heading text-sm font-semibold tracking-wide text-white/90 uppercase">
            Contato
          </h3>
          <ul className="flex flex-col gap-3 text-sm text-white/60">
            <li className="flex items-start gap-2.5">
              <Icon name="MapPinned" className="mt-0.5 size-4 shrink-0 text-amber-500" aria-hidden="true" />
              <span>
                {business.address.street}, {business.address.neighborhood}
                <br />
                {business.address.city} - {business.address.state}, {business.address.zip}
                {business.address.reference ? (
                  <>
                    <br />
                    <span className="text-white/65">{business.address.reference}</span>
                  </>
                ) : null}
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <Icon name="Phone" className="size-4 shrink-0 text-amber-500" aria-hidden="true" />
              <a href={`tel:+${business.whatsappNumber}`} className="transition-colors hover:text-white">
                {business.phoneDisplay}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <Icon name="Clock" className="mt-0.5 size-4 shrink-0 text-amber-500" aria-hidden="true" />
              <span className="flex flex-col gap-0.5">
                {business.hours.map((row) => (
                  <span key={row.days}>
                    {row.days}: {row.hours}
                  </span>
                ))}
              </span>
            </li>
          </ul>
          <div className="h-40 w-full overflow-hidden rounded-2xl border border-white/10">
            <GoogleMapEmbed />
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col items-center justify-between gap-3 py-6 text-xs text-white/65 sm:flex-row">
          <p>
            © {year} {business.name}. Todos os direitos reservados.
          </p>
          <Link href="/politica-de-privacidade" className="transition-colors hover:text-white">
            Política de Privacidade
          </Link>
        </div>
      </div>
    </footer>
  );
}
