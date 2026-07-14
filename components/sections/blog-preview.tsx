import Link from "next/link";

import { Button } from "@/components/ui/button";
import { BlogCard } from "@/components/blog/blog-card";
import { MediaPlaceholder } from "@/components/shared/media-placeholder";
import { SectionHeading } from "@/components/shared/section-heading";
import { getAllBlogPosts } from "@/lib/mdx";

export function BlogPreview() {
  const posts = getAllBlogPosts().slice(0, 3);

  if (posts.length === 0) return null;

  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="container-site">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Blog"
            title="Dicas e conteúdo sobre piscinas e spas"
            className="mb-0"
          />
          <Button variant="outline" render={<Link href="/blog" />}>
            Ver Todos os Artigos
          </Button>
        </div>
        <MediaPlaceholder
          media={{
            alt: "Momento de leitura tranquilo junto à piscina ao entardecer",
            placeholderIcon: "FileText",
            placeholderTone: "amber",
            image: "/images/blog.jpg",
            video: "/videos/blog.mp4",
          }}
          className="mt-10 aspect-21/9 w-full max-lg:aspect-16/9"
          iconClassName="size-10"
        />
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
