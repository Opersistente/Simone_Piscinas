import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";

import { PageHeader } from "@/components/shared/page-header";
import { JsonLd } from "@/components/shared/json-ld";
import { getAllBlogPosts, getBlogPostBySlug } from "@/lib/mdx";
import { articleJsonLd, buildMetadata } from "@/lib/seo";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllBlogPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};

  return buildMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    keywords: post.tags,
  });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) notFound();

  const formattedDate = new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date(post.date));

  return (
    <>
      <JsonLd data={articleJsonLd(post)} />
      <PageHeader
        eyebrow={formattedDate}
        title={post.title}
        description={post.description}
        breadcrumbs={[{ label: "Blog", href: "/blog" }, { label: post.title }]}
      />
      <article className="bg-white py-16 sm:py-20">
        <div className="container-site max-w-2xl">
          <div className="prose prose-neutral max-w-none prose-headings:font-heading prose-a:text-pool-700 prose-a:no-underline hover:prose-a:underline">
            <MDXRemote source={post.content} />
          </div>
        </div>
      </article>
    </>
  );
}
