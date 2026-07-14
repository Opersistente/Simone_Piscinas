import { business } from "@/data/business";
import { cn } from "@/lib/utils";

interface GoogleMapEmbedProps {
  className?: string;
  title?: string;
}

export function GoogleMapEmbed({ className, title }: GoogleMapEmbedProps) {
  return (
    <iframe
      src={business.mapEmbedSrc}
      title={title ?? `Mapa de localização da ${business.name} em Brusque - SC`}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      className={cn("h-full w-full rounded-2xl border-0", className)}
    />
  );
}
