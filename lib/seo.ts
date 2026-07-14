import type { Metadata } from "next";

import { SITE_NAME, SITE_URL } from "@/lib/constants";
import { business } from "@/data/business";
import type { BreadcrumbItem } from "@/types/nav";
import type { FaqItem } from "@/types/business";
import type { ServiceItem } from "@/types/product";
import type { BlogPost } from "@/types/blog";
import type { GoogleReviewsSummary } from "@/types/testimonial";

interface BuildMetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}

export function buildMetadata({
  title,
  description,
  path,
  keywords,
}: BuildMetadataOptions): Metadata {
  const url = `${SITE_URL}${path}`;

  return {
    title,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: "pt_BR",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

function openingHoursSpecification() {
  return business.hours
    .filter((row) => row.hours.toLowerCase() !== "fechado")
    .flatMap((row) => {
      const dayMap: Record<string, string[]> = {
        "segunda a sexta-feira": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
        ],
        sábados: ["Saturday"],
      };
      const days = dayMap[row.days.toLowerCase()] ?? [];
      const ranges = row.hours.split(",").map((range) => range.trim());

      return ranges.map((range) => {
        const [opens, closes] = range.split(/[–-]/).map((value) => value.trim());
        return {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: days,
          opens,
          closes,
        };
      });
    });
}

export function localBusinessJsonLd(reviews?: GoogleReviewsSummary) {
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": `${SITE_URL}/#business`,
    name: business.name,
    description:
      "Especialistas em piscinas de fibra e alvenaria, spas, banheiras, tratamento de água, manutenção e produtos químicos em Brusque - SC.",
    url: SITE_URL,
    telephone: business.whatsappNumber,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address.street,
      addressLocality: business.address.city,
      addressRegion: business.address.state,
      postalCode: business.address.zip,
      addressCountry: "BR",
    },
    openingHoursSpecification: openingHoursSpecification(),
    sameAs: Object.values(business.social).filter(Boolean),
    ...(reviews && reviews.totalReviews > 0
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: reviews.averageRating,
            reviewCount: reviews.totalReviews,
          },
        }
      : {}),
  };
}

export function breadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      ...(item.href ? { item: `${SITE_URL}${item.href}` } : {}),
    })),
  };
}

export function faqJsonLd(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function serviceJsonLd(service: ServiceItem) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: service.title,
    name: service.title,
    description: service.description,
    url: `${SITE_URL}${service.href}`,
    provider: {
      "@type": "HomeAndConstructionBusiness",
      "@id": `${SITE_URL}/#business`,
      name: business.name,
    },
    areaServed: {
      "@type": "City",
      name: business.address.city,
    },
  };
}

export function articleJsonLd(post: BlogPost) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    author: {
      "@type": "Organization",
      name: business.name,
    },
    publisher: {
      "@type": "Organization",
      name: business.name,
    },
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
  };
}
