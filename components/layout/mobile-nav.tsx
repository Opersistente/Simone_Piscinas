"use client";

import { useState } from "react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Icon } from "@/components/shared/icon";
import { WhatsAppCtaButton } from "@/components/shared/whatsapp-cta-button";
import { mainNav } from "@/data/nav";
import { business } from "@/data/business";
import { whatsappMessages } from "@/lib/whatsapp";

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            aria-label="Abrir menu"
            className="lg:hidden"
          />
        }
      >
        <Icon name="Menu" />
      </SheetTrigger>
      <SheetContent side="right" className="flex flex-col gap-0 p-0">
        <SheetHeader className="border-b border-border px-6 py-5">
          <SheetTitle className="font-heading text-xl">
            Simone Piscinas
          </SheetTitle>
        </SheetHeader>

        <nav className="flex-1 overflow-y-auto px-6 py-6" aria-label="Navegação principal">
          <ul className="flex flex-col gap-1">
            {mainNav.map((item) => (
              <li key={item.label}>
                <SheetClose
                  render={<Link href={item.href} />}
                  className="block rounded-lg px-2 py-2.5 text-base font-medium text-ink-950 transition-colors hover:bg-muted"
                >
                  {item.label}
                </SheetClose>
                {item.children ? (
                  <ul className="mt-1 mb-2 ml-3 flex flex-col gap-0.5 border-l border-border pl-4">
                    {item.children.map((child) => (
                      <li key={child.label}>
                        <SheetClose
                          render={<Link href={child.href} />}
                          className="block rounded-lg px-2 py-2 text-sm text-ink-500 transition-colors hover:bg-muted hover:text-pool-700"
                        >
                          {child.label}
                        </SheetClose>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col gap-3 border-t border-border px-6 py-6">
          <SheetClose
            render={<Link href="/orcamento" />}
            className="inline-flex h-11 items-center justify-center rounded-lg bg-amber-500 px-5 text-sm font-medium text-ink-950 transition-colors hover:bg-amber-600"
          >
            Solicitar Orçamento
          </SheetClose>
          <WhatsAppCtaButton
            message={whatsappMessages.generic}
            size="lg"
            className="h-11 w-full"
          >
            Falar no WhatsApp
          </WhatsAppCtaButton>
          <a
            href={`tel:+${business.whatsappNumber}`}
            className="flex items-center justify-center gap-2 text-sm text-ink-500 transition-colors hover:text-pool-700"
          >
            <Icon name="Phone" className="size-4" aria-hidden="true" />
            {business.phoneDisplay}
          </a>
        </div>
      </SheetContent>
    </Sheet>
  );
}
