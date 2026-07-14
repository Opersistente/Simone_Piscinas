"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Icon } from "@/components/shared/icon";
import { WhatsAppCtaButton } from "@/components/shared/whatsapp-cta-button";
import { MobileNav } from "@/components/layout/mobile-nav";
import { mainNav } from "@/data/nav";
import { whatsappMessages } from "@/lib/whatsapp";
import { useScrollPosition } from "@/hooks/use-scroll-position";
import { useScrollDirection } from "@/hooks/use-scroll-direction";
import { cn } from "@/lib/utils";

export function Navbar() {
  const scrolled = useScrollPosition(12);
  const hidden = useScrollDirection(96);
  const pathname = usePathname();
  const [servicesOpen, setServicesOpen] = useState(false);
  const showServicesPanel = servicesOpen && !hidden;

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full border-b border-transparent bg-white/90 backdrop-blur-md transition-[transform,box-shadow] duration-300 ease-out",
        scrolled && "border-border shadow-[0_1px_0_0_rgba(0,0,0,0.02),0_8px_24px_-16px_rgba(6,35,44,0.25)]",
        hidden ? "-translate-y-full" : "translate-y-0"
      )}
    >
      <div className="container-site flex h-18 items-center justify-between py-3">
        <Link
          href="/"
          className="font-heading flex items-center gap-2 text-xl font-semibold text-pool-900"
        >
          <span className="flex size-9 items-center justify-center rounded-full bg-pool-700 text-white">
            <Icon name="Waves" className="size-5" aria-hidden="true" />
          </span>
          Simone Piscinas
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navegação principal">
          {mainNav.map((item) => {
            const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

            if (item.children) {
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <button
                    type="button"
                    aria-expanded={servicesOpen}
                    aria-haspopup="true"
                    onClick={() => setServicesOpen((open) => !open)}
                    className={cn(
                      "flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-ink-700 transition-colors hover:bg-muted hover:text-pool-700",
                      isActive && "text-pool-700"
                    )}
                  >
                    {item.label}
                    <Icon name="ChevronDown" className="size-3.5" aria-hidden="true" />
                  </button>
                  {showServicesPanel ? (
                    <div className="absolute top-full left-0 w-56 rounded-xl border border-border bg-white p-2 shadow-lg">
                      {item.children.map((child) => (
                        <Link
                          key={child.label}
                          href={child.href}
                          className="block rounded-lg px-3 py-2 text-sm text-ink-700 transition-colors hover:bg-muted hover:text-pool-700"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              );
            }

            return (
              <Link
                key={item.label}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm font-medium text-ink-700 transition-colors hover:bg-muted hover:text-pool-700",
                  isActive && "text-pool-700"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Button variant="cta" render={<Link href="/orcamento" />}>
            Solicitar Orçamento
          </Button>
          <WhatsAppCtaButton message={whatsappMessages.generic}>
            Falar no WhatsApp
          </WhatsAppCtaButton>
        </div>

        <MobileNav />
      </div>
    </header>
  );
}
