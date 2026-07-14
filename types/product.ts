export interface MediaSlot {
  alt: string;
  placeholderIcon: string;
  placeholderTone?: "pool" | "amber" | "ink";
  /** Static photo, used as-is when there's no video, and as the video's poster frame otherwise. */
  image?: string;
  video?: string;
}

export type ServiceSlug =
  | "piscinas"
  | "spas"
  | "banheiras"
  | "tratamento-de-agua"
  | "produtos-quimicos"
  | "manutencao";

export interface ServiceItem {
  slug: ServiceSlug;
  title: string;
  shortDescription: string;
  description: string;
  icon: string;
  href: string;
  benefits: string[];
  media: MediaSlot;
}

export type CatalogCategorySlug =
  | "piscinas"
  | "spas"
  | "moveis"
  | "produtos"
  | "equipamentos";

export interface CatalogCategory {
  slug: CatalogCategorySlug;
  title: string;
  description: string;
  icon: string;
}

export interface CatalogItem {
  slug: string;
  category: CatalogCategorySlug;
  subcategory?: string;
  name: string;
  shortDescription: string;
  media: MediaSlot;
  featured?: boolean;
}

export interface PartnerBrand {
  name: string;
}

export interface GalleryImage {
  id: string;
  title: string;
  category: "piscinas" | "spas" | "banheiras" | "area-de-lazer";
  media: MediaSlot;
}

export interface BeforeAfterItem {
  id: string;
  title: string;
  description: string;
  before: MediaSlot;
  after: MediaSlot;
}
