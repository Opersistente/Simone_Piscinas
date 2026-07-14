import { Icon } from "@/components/shared/icon";
import { buildWhatsAppLink, whatsappMessages } from "@/lib/whatsapp";

export function WhatsAppFloatButton() {
  const href = buildWhatsAppLink({ message: whatsappMessages.generic });

  return (
    <>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar no WhatsApp com a Simone Piscinas"
        className="fixed inset-x-0 bottom-0 z-40 flex h-14 items-center justify-center gap-2 bg-pool-700 text-sm font-semibold text-white sm:hidden"
      >
        <Icon name="MessageCircle" className="size-5" aria-hidden="true" />
        Falar no WhatsApp
      </a>

      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar no WhatsApp com a Simone Piscinas"
        className="fixed right-6 bottom-6 z-40 hidden size-14 items-center justify-center rounded-full bg-pool-700 text-white shadow-lg shadow-pool-950/20 transition-transform hover:scale-105 sm:flex"
      >
        <Icon name="MessageCircle" className="size-6" aria-hidden="true" />
      </a>
    </>
  );
}
