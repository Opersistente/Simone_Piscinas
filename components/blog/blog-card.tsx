import Link from "next/link";

import { Icon } from "@/components/shared/icon";
import { MediaPlaceholder } from "@/components/shared/media-placeholder";
import type { BlogFrontmatter } from "@/types/blog";

interface BlogCardProps {
  post: BlogFrontmatter & { readingTimeMinutes?: number };
}

export function BlogCard({ post }: BlogCardProps) {
  const formattedDate = new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date(post.date));

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-border transition-shadow hover:shadow-lg hover:shadow-pool-950/5"
    >
      <MediaPlaceholder
        media={{ alt: post.title, placeholderIcon: post.coverIcon, placeholderTone: "pool" }}
        className="aspect-16/10 w-full rounded-none"
      />
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-2 text-xs text-ink-500">
          <Icon name="Calendar" className="size-3.5" aria-hidden="true" />
          <time dateTime={post.date}>{formattedDate}</time>
          {post.readingTimeMinutes ? (
            <>
              <span aria-hidden="true">·</span>
              <span>{post.readingTimeMinutes} min de leitura</span>
            </>
          ) : null}
        </div>
        <h3 className="font-heading mt-2 text-lg font-semibold text-ink-950 group-hover:text-pool-700">
          {post.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-500">
          {post.description}
        </p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-pool-700">
          Ler artigo
          <Icon name="ArrowRight" className="size-3.5" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
