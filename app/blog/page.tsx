import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { BlogCard } from "@/components/blog/blog-card";
import { getAllBlogPosts } from "@/lib/mdx";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Blog",
  description:
    "Dicas e conteúdo sobre piscinas, spas e tratamento de água da Simone Piscinas.",
  path: "/blog",
});

export default function BlogPage() {
  const posts = getAllBlogPosts();

  return (
    <>
      <PageHeader
        eyebrow="Blog"
        title="Dicas e conteúdo sobre piscinas e spas"
        breadcrumbs={[{ label: "Blog" }]}
      />
      <section className="bg-white py-16 sm:py-20">
        <div className="container-site">
          {posts.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>
          ) : (
            <p className="text-sm text-ink-500">Em breve, novos artigos por aqui.</p>
          )}
        </div>
      </section>
    </>
  );
}
