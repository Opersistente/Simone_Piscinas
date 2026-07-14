import type { BeforeAfterItem, GalleryImage } from "@/types/product";

export const beforeAfterItems: BeforeAfterItem[] = [
  {
    id: "reforma-piscina-alvenaria",
    title: "Reforma de piscina de alvenaria",
    description: "Troca de revestimento e modernização do deck.",
    before: { alt: "Piscina de alvenaria abandonada antes da reforma", placeholderIcon: "HardHat", placeholderTone: "ink", image: "/images/antes.jpg" },
    after: { alt: "Piscina de alvenaria com água cristalina após a reforma", placeholderIcon: "Waves", placeholderTone: "pool", image: "/images/depois.jpg" },
  },
  {
    id: "quintal-vazio-para-piscina-fibra",
    title: "Quintal vazio até a piscina pronta",
    description: "Instalação completa de piscina de fibra e área de lazer.",
    before: { alt: "Quintal vazio antes da instalação da piscina", placeholderIcon: "MapPin", placeholderTone: "ink" },
    after: { alt: "Quintal com piscina de fibra instalada", placeholderIcon: "Waves", placeholderTone: "pool" },
  },
  {
    id: "area-de-lazer-completa",
    title: "Área de lazer completa",
    description: "Piscina, deck e móveis integrados em um único projeto.",
    before: { alt: "Área externa antes do projeto de área de lazer", placeholderIcon: "MapPin", placeholderTone: "ink" },
    after: { alt: "Área de lazer completa com piscina e deck", placeholderIcon: "Armchair", placeholderTone: "amber" },
  },
];

export const galleryImages: GalleryImage[] = [
  { id: "g1", title: "Piscina de fibra residencial", category: "piscinas", media: { alt: "Piscina de fibra residencial", placeholderIcon: "Waves", placeholderTone: "pool" } },
  { id: "g2", title: "Piscina de alvenaria com deck", category: "piscinas", media: { alt: "Piscina de alvenaria com deck de madeira", placeholderIcon: "Waves", placeholderTone: "pool" } },
  { id: "g3", title: "Spa com hidromassagem", category: "spas", media: { alt: "Spa com hidromassagem instalado em área externa", placeholderIcon: "Sparkles", placeholderTone: "amber" } },
  { id: "g4", title: "Detalhe da hidromassagem", category: "spas", media: { alt: "Detalhe dos jatos de hidromassagem do spa", placeholderIcon: "Sparkles", placeholderTone: "amber" } },
  { id: "g5", title: "Banheira de hidromassagem", category: "banheiras", media: { alt: "Banheira de hidromassagem instalada", placeholderIcon: "Bath", placeholderTone: "pool" } },
  { id: "g6", title: "Deck e espreguiçadeiras", category: "area-de-lazer", media: { alt: "Deck com espreguiçadeiras junto à piscina", placeholderIcon: "Armchair", placeholderTone: "ink" } },
  { id: "g7", title: "Piscina iluminada à noite", category: "piscinas", media: { alt: "Piscina residencial iluminada durante a noite", placeholderIcon: "Waves", placeholderTone: "pool" } },
  { id: "g8", title: "Área de lazer com churrasqueira", category: "area-de-lazer", media: { alt: "Área de lazer com piscina e espaço gourmet", placeholderIcon: "Armchair", placeholderTone: "amber" } },
];
