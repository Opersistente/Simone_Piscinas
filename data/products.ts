import type { CatalogCategory, CatalogItem } from "@/types/product";

export const catalogCategories: CatalogCategory[] = [
  {
    slug: "piscinas",
    title: "Piscinas",
    description: "Modelos de fibra e projetos de alvenaria.",
    icon: "Waves",
  },
  {
    slug: "spas",
    title: "Spas",
    description: "Spas e ofurôs com hidromassagem.",
    icon: "Sparkles",
  },
  {
    slug: "moveis",
    title: "Móveis",
    description: "Móveis e itens para a área de lazer.",
    icon: "Armchair",
  },
  {
    slug: "produtos",
    title: "Produtos",
    description: "Produtos químicos e acessórios para tratamento.",
    icon: "Beaker",
  },
  {
    slug: "equipamentos",
    title: "Equipamentos",
    description: "Bombas, filtros e sistemas de aquecimento.",
    icon: "Settings2",
  },
];

export const catalogItems: CatalogItem[] = [
  {
    slug: "piscina-fibra-retangular",
    category: "piscinas",
    subcategory: "Piscinas de Fibra",
    name: "Piscina de Fibra Retangular",
    shortDescription: "Modelo compacto, ideal para quintais residenciais.",
    media: { alt: "Piscina de fibra retangular instalada em quintal residencial", placeholderIcon: "Waves", placeholderTone: "pool", image: "/images/piscina-de-fibra.jpg", video: "/videos/piscina-de-fibra.mp4" },
    featured: true,
  },
  {
    slug: "piscina-fibra-organica",
    category: "piscinas",
    subcategory: "Piscinas de Fibra",
    name: "Piscina de Fibra Formato Orgânico",
    shortDescription: "Linhas curvas para um visual mais natural.",
    media: { alt: "Piscina de fibra com formato orgânico e curvas", placeholderIcon: "Waves", placeholderTone: "pool" },
  },
  {
    slug: "piscina-alvenaria-sob-medida",
    category: "piscinas",
    subcategory: "Piscinas de Alvenaria",
    name: "Piscina de Alvenaria Sob Medida",
    shortDescription: "Projeto personalizado para o seu terreno.",
    media: { alt: "Piscina de alvenaria sob medida em construção", placeholderIcon: "HardHat", placeholderTone: "ink" },
    featured: true,
  },
  {
    slug: "spa-4-lugares",
    category: "spas",
    subcategory: "Spas",
    name: "Spa com Hidromassagem 4 Lugares",
    shortDescription: "Spa compacto para famílias pequenas.",
    media: { alt: "Spa com hidromassagem para quatro pessoas", placeholderIcon: "Sparkles", placeholderTone: "amber" },
  },
  {
    slug: "spa-6-lugares",
    category: "spas",
    subcategory: "Spas",
    name: "Spa com Hidromassagem 6 Lugares",
    shortDescription: "Mais espaço para reunir família e amigos.",
    media: { alt: "Spa com hidromassagem para seis pessoas", placeholderIcon: "Sparkles", placeholderTone: "amber" },
    featured: true,
  },
  {
    slug: "banheira-hidro-casal",
    category: "spas",
    subcategory: "Banheiras",
    name: "Banheira de Hidromassagem Casal",
    shortDescription: "Conforto e relaxamento para dois.",
    media: { alt: "Banheira de hidromassagem para casal", placeholderIcon: "Bath", placeholderTone: "pool" },
  },
  {
    slug: "deck-madeira-plastica",
    category: "moveis",
    subcategory: "Área de Lazer",
    name: "Deck em Madeira Plástica",
    shortDescription: "Acabamento resistente para bordas de piscina.",
    media: { alt: "Deck em madeira plástica ao redor de piscina", placeholderIcon: "Armchair", placeholderTone: "ink" },
  },
  {
    slug: "espreguicadeiras",
    category: "moveis",
    subcategory: "Área de Lazer",
    name: "Espreguiçadeiras para Piscina",
    shortDescription: "Conforto para os dias de sol na área de lazer.",
    media: { alt: "Espreguiçadeiras posicionadas junto à piscina", placeholderIcon: "Armchair", placeholderTone: "amber" },
  },
  {
    slug: "cloro-granulado",
    category: "produtos",
    subcategory: "Produtos Químicos",
    name: "Cloro Granulado",
    shortDescription: "Tratamento e desinfecção da água da piscina.",
    media: { alt: "Embalagem de cloro granulado para piscina", placeholderIcon: "Beaker", placeholderTone: "amber" },
    featured: true,
  },
  {
    slug: "kit-teste-agua",
    category: "produtos",
    subcategory: "Acessórios",
    name: "Kit de Teste de Água",
    shortDescription: "Medição de pH e cloro em poucos minutos.",
    media: { alt: "Kit de teste de água para piscina", placeholderIcon: "FlaskConical", placeholderTone: "pool" },
  },
  {
    slug: "bomba-filtrante",
    category: "equipamentos",
    subcategory: "Bombas e Filtros",
    name: "Bomba e Filtro para Piscina",
    shortDescription: "Circulação e filtragem eficientes da água.",
    media: { alt: "Bomba e filtro para piscina instalados", placeholderIcon: "Settings2", placeholderTone: "ink" },
  },
  {
    slug: "aquecedor-piscina",
    category: "equipamentos",
    subcategory: "Aquecimento",
    name: "Sistema de Aquecimento para Piscina",
    shortDescription: "Estenda a temporada de uso da sua piscina.",
    media: { alt: "Sistema de aquecimento instalado próximo à piscina", placeholderIcon: "Thermometer", placeholderTone: "amber" },
  },
];

export function getCatalogItemsByCategory(category: string): CatalogItem[] {
  return catalogItems.filter((item) => item.category === category);
}
