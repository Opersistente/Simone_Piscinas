"use client";

import Image from "next/image";

import { cn } from "@/lib/utils";
import { useMediaQuery } from "@/hooks/use-media-query";
import { useScrollInView } from "@/hooks/use-in-view";

interface BackgroundVideoProps {
  src: string;
  /** Static photo: used as the video's poster frame, and as the fallback when video can't play. */
  image?: string;
  className?: string;
  overlayClassName?: string;
  /** Above-the-fold usage (e.g. hero): skip the in-view gate and start loading immediately. */
  eager?: boolean;
}

/**
 * Full-bleed decorative video background. Respects prefers-reduced-motion
 * (falls back to `image`, or just the section's own background color) and,
 * unless `eager`, only starts loading once scrolled near the viewport.
 */
export function BackgroundVideo({
  src,
  image,
  className,
  overlayClassName,
  eager = false,
}: BackgroundVideoProps) {
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const { ref, inView } = useScrollInView({ margin: "200px" });
  const shouldPlay = !reduceMotion && (eager || inView);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn("absolute inset-0 overflow-hidden", className)}
    >
      {shouldPlay ? (
        <video
          className="h-full w-full object-cover"
          src={src}
          poster={image}
          autoPlay
          loop
          muted
          playsInline
          preload={eager ? "auto" : "metadata"}
        />
      ) : image ? (
        <Image
          src={image}
          alt=""
          fill
          priority={eager}
          sizes="100vw"
          className="object-cover"
        />
      ) : null}
      <div className={cn("absolute inset-0", overlayClassName)} />
    </div>
  );
}
