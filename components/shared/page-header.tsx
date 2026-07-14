import type { CSSProperties } from "react";

import { BreadcrumbTrail } from "@/components/shared/breadcrumb-trail";
import { BackgroundVideo } from "@/components/shared/background-video";
import type { BreadcrumbItem } from "@/types/nav";

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  breadcrumbs: BreadcrumbItem[];
}

const lightOnDarkVars = {
  "--foreground": "#ffffff",
  "--muted-foreground": "rgba(255,255,255,0.65)",
} as CSSProperties;

export function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumbs,
}: PageHeaderProps) {
  return (
    <section className="relative isolate overflow-hidden bg-pool-950 py-20 text-white sm:py-24">
      <BackgroundVideo
        src="/videos/banner-de-fundo.mp4"
        image="/images/banner-de-fundo.jpg"
        eager
        overlayClassName="bg-gradient-to-r from-pool-950/92 via-pool-950/75 to-pool-950/55"
      />
      <div className="container-site relative" style={lightOnDarkVars}>
        <BreadcrumbTrail items={breadcrumbs} className="mb-6" />
        {eyebrow ? (
          <span className="mb-3 inline-block text-xs font-semibold tracking-[0.2em] text-amber-300 uppercase">
            {eyebrow}
          </span>
        ) : null}
        <h1 className="font-heading max-w-2xl text-3xl font-semibold text-balance text-white sm:text-4xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-4 max-w-xl text-base leading-relaxed text-pretty text-white/75">
            {description}
          </p>
        ) : null}
      </div>
    </section>
  );
}
