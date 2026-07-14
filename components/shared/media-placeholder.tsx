"use client";

import Image from "next/image";

import { Icon } from "@/components/shared/icon";
import { cn } from "@/lib/utils";
import { useMediaQuery } from "@/hooks/use-media-query";
import { useScrollInView } from "@/hooks/use-in-view";
import type { MediaSlot } from "@/types/product";

const toneStyles: Record<NonNullable<MediaSlot["placeholderTone"]>, string> = {
  pool: "from-pool-700 via-pool-500 to-pool-300 text-white",
  amber: "from-amber-600 via-amber-500 to-amber-300 text-ink-950",
  ink: "from-ink-950 via-ink-700 to-pool-900 text-white",
};

interface MediaPlaceholderProps {
  media: MediaSlot;
  className?: string;
  iconClassName?: string;
  /** Extra classes for the inner <video>/<img> itself — e.g. a custom object-position or zoom for art direction. */
  mediaClassName?: string;
  priority?: boolean;
}

/**
 * Bloco visual para os espaços de foto/vídeo do site. Prioridade: vídeo
 * (quando em tela e o usuário não pediu menos movimento) > foto estática
 * (`media.image`, também usada como poster do vídeo) > gradiente com ícone,
 * usado apenas quando nem vídeo nem foto existem para aquele espaço.
 */
export function MediaPlaceholder({
  media,
  className,
  iconClassName,
  mediaClassName,
  priority = false,
}: MediaPlaceholderProps) {
  const tone = media.placeholderTone ?? "pool";
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const { ref, inView } = useScrollInView({ margin: "200px" });

  const showVideo = Boolean(media.video) && inView && !reduceMotion;
  const showImage = !showVideo && Boolean(media.image);

  return (
    <div
      ref={ref}
      role="img"
      aria-label={media.alt}
      className={cn(
        "relative flex items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br",
        toneStyles[tone],
        className
      )}
    >
      {showVideo ? (
        <video
          className={cn("absolute inset-0 h-full w-full object-cover", mediaClassName)}
          src={media.video}
          poster={media.image}
          aria-hidden="true"
          tabIndex={-1}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
        />
      ) : showImage ? (
        <Image
          src={media.image as string}
          alt=""
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          priority={priority}
          className={cn("object-cover", mediaClassName)}
        />
      ) : (
        <>
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-[0.08] [background-image:radial-gradient(currentColor_1.5px,transparent_1.5px)] [background-size:18px_18px]"
          />
          <Icon
            name={media.placeholderIcon}
            aria-hidden="true"
            strokeWidth={1.25}
            className={cn(
              "relative size-12 opacity-90 sm:size-16",
              iconClassName
            )}
          />
        </>
      )}
    </div>
  );
}
