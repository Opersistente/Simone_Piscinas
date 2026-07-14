import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/constants";
import { getAllBlogPosts } from "@/lib/mdx";
import { catalogCategories, getCatalogItemsByCategory } from "@/data/products";

const STATIC_PATHS = [
  "",
  "/empresa",
  "/piscinas",
  "/spas",
  "/produtos",
  "/tratamento-de-agua",
  "/manutencao",
  "/galeria",
  "/blog",
  "/contato",
  "/orcamento",
  "/politica-de-privacidade",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes = STATIC_PATHS.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
  }));

  const blogRoutes = getAllBlogPosts().map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.date),
  }));

  const categoryRoutes = catalogCategories.map((category) => ({
    url: `${SITE_URL}/produtos/${category.slug}`,
    lastModified: now,
  }));

  const poolRoutes = getCatalogItemsByCategory("piscinas").map((item) => ({
    url: `${SITE_URL}/piscinas/${item.slug}`,
    lastModified: now,
  }));

  const spaRoutes = getCatalogItemsByCategory("spas").map((item) => ({
    url: `${SITE_URL}/spas/${item.slug}`,
    lastModified: now,
  }));

  return [...staticRoutes, ...blogRoutes, ...categoryRoutes, ...poolRoutes, ...spaRoutes];
}
