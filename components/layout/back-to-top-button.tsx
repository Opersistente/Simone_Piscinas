"use client";

import { Icon } from "@/components/shared/icon";
import { useScrollPosition } from "@/hooks/use-scroll-position";
import { cn } from "@/lib/utils";

export function BackToTopButton() {
  const visible = useScrollPosition(480);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Voltar ao topo"
      className={cn(
        "fixed right-6 bottom-24 z-30 flex size-11 items-center justify-center rounded-full border border-border bg-white text-ink-700 shadow-md transition-all duration-200 sm:right-24 sm:bottom-6",
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0"
      )}
    >
      <Icon name="ArrowUp" className="size-5" aria-hidden="true" />
    </button>
  );
}
