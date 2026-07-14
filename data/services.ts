import type { ServiceItem } from "@/types/product";

export const services: ServiceItem[] = [
  {
    slug: "piscinas",
    title: "Piscinas",
    shortDescription:
      "Piscinas de fibra e alvenaria projetadas sob medida para o seu espaço.",
    description:
      "Projetamos e instalamos piscinas de fibra e de alvenaria pensadas para o seu terreno, sua rotina e o estilo da sua casa. Da escolha do modelo à entrega final, cuidamos de cada etapa com uma equipe especializada.",
    icon: "Waves",
    href: "/piscinas",
    benefits: [
      "Modelos de fibra prontos para instalação rápida",
      "Projetos de alvenaria sob medida",
      "Acabamentos e revestimentos premium",
      "Acompanhamento técnico em todas as fases",
    ],
    media: { alt: "Piscina residencial com deck de madeira em Brusque", placeholderIcon: "Waves", placeholderTone: "pool", image: "/images/piscina-de-fibra.jpg", video: "/videos/piscina-de-fibra.mp4" },
  },
  {
    slug: "spas",
    title: "Spas",
    shortDescription:
      "Spas e ofurôs para transformar a área de lazer em um refúgio de bem-estar.",
    description:
      "Spas compactos ou completos, com hidromassagem e acabamento premium, para criar um espaço de relaxamento dentro de casa ou na área externa.",
    icon: "Sparkles",
    href: "/spas",
    benefits: [
      "Modelos para diferentes capacidades e espaços",
      "Sistema de hidromassagem e aquecimento",
      "Instalação e configuração completas",
      "Baixa manutenção no dia a dia",
    ],
    media: { alt: "Spa com hidromassagem em área externa", placeholderIcon: "Sparkles", placeholderTone: "amber", image: "/images/spas.jpg" },
  },
  {
    slug: "banheiras",
    title: "Banheiras",
    shortDescription: "Banheiras de hidromassagem para o seu banheiro ou área de lazer.",
    description:
      "Banheiras de hidromassagem em diferentes tamanhos e acabamentos, com instalação profissional e acessórios de qualidade.",
    icon: "Bath",
    href: "/produtos",
    benefits: [
      "Modelos individuais e para casais",
      "Hidromassagem com controle de intensidade",
      "Instalação hidráulica e elétrica completa",
    ],
    media: { alt: "Banheira de hidromassagem em banheiro moderno", placeholderIcon: "Bath", placeholderTone: "pool", image: "/images/banheiras.jpg", video: "/videos/banheiras.mp4" },
  },
  {
    slug: "tratamento-de-agua",
    title: "Tratamento de Água",
    shortDescription: "Água sempre limpa, cristalina e segura para toda a família.",
    description:
      "Análise, equilíbrio químico e sistemas de filtragem para manter a água da sua piscina ou spa sempre cristalina, com o mínimo de esforço.",
    icon: "Droplets",
    href: "/tratamento-de-agua",
    benefits: [
      "Análise de pH, cloro e alcalinidade",
      "Sistemas de filtragem e automação",
      "Orientação sobre a rotina ideal de tratamento",
    ],
    media: { alt: "Água cristalina de piscina tratada", placeholderIcon: "Droplets", placeholderTone: "pool", image: "/images/tratamento-de-agua.jpg", video: "/videos/tratamento-de-agua.mp4" },
  },
  {
    slug: "produtos-quimicos",
    title: "Produtos Químicos",
    shortDescription: "Linha completa de produtos das melhores marcas do mercado.",
    description:
      "Cloro, algicidas, clarificantes e demais produtos químicos de marcas reconhecidas, com orientação de uso para cada tipo de piscina.",
    icon: "Beaker",
    href: "/produtos",
    benefits: [
      "Marcas reconhecidas no mercado",
      "Orientação de dosagem e aplicação",
      "Disponibilidade para retirada na loja",
    ],
    media: { alt: "Produtos químicos para tratamento de piscina", placeholderIcon: "Beaker", placeholderTone: "amber", image: "/images/produtos-quimicos.jpg" },
  },
  {
    slug: "manutencao",
    title: "Manutenção",
    shortDescription: "Manutenção preventiva e assistência técnica especializada.",
    description:
      "Planos de manutenção preventiva e assistência técnica para bombas, filtros, aquecedores e demais equipamentos da sua piscina ou spa.",
    icon: "Wrench",
    href: "/manutencao",
    benefits: [
      "Manutenção preventiva periódica",
      "Assistência técnica especializada",
      "Reposição de peças e equipamentos",
    ],
    media: { alt: "Técnico realizando manutenção em equipamento de piscina", placeholderIcon: "Wrench", placeholderTone: "ink", image: "/images/manutencao.jpg", video: "/videos/manutencao.mp4" },
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return services.find((service) => service.slug === slug);
}
