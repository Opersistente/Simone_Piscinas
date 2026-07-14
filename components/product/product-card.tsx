import { MediaPlaceholder } from "@/components/shared/media-placeholder";
import { WhatsAppCtaButton } from "@/components/shared/whatsapp-cta-button";
import { whatsappMessages } from "@/lib/whatsapp";
import type { CatalogItem } from "@/types/product";

interface ProductCardProps {
  item: CatalogItem;
}

export function ProductCard({ item }: ProductCardProps) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-border">
      <MediaPlaceholder media={item.media} className="aspect-4/3 w-full rounded-none" />
      <div className="flex flex-1 flex-col p-5">
        {item.subcategory ? (
          <span className="text-xs font-semibold tracking-wide text-pool-700 uppercase">
            {item.subcategory}
          </span>
        ) : null}
        <h3 className="font-heading mt-1 text-base font-semibold text-ink-950">
          {item.name}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-500">
          {item.shortDescription}
        </p>
        <WhatsAppCtaButton
          message={whatsappMessages.produto(item.name)}
          size="sm"
          className="mt-4 w-fit"
        >
          Consultar no WhatsApp
        </WhatsAppCtaButton>
      </div>
    </article>
  );
}
