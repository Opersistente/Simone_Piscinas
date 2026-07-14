import type { ProcessStep } from "@/types/business";

export const processSteps: ProcessStep[] = [
  {
    step: 1,
    title: "Visita",
    description: "Visitamos o local para entender o espaço e suas necessidades.",
    icon: "MapPin",
  },
  {
    step: 2,
    title: "Projeto",
    description: "Desenvolvemos o projeto ideal para o seu terreno e seu estilo.",
    icon: "PencilRuler",
  },
  {
    step: 3,
    title: "Orçamento",
    description: "Apresentamos um orçamento detalhado, sem surpresas.",
    icon: "FileText",
  },
  {
    step: 4,
    title: "Execução",
    description: "Nossa equipe executa a obra com acompanhamento em cada etapa.",
    icon: "HardHat",
  },
  {
    step: 5,
    title: "Entrega",
    description: "Entregamos o espaço pronto para uso, com tudo testado.",
    icon: "PackageCheck",
  },
  {
    step: 6,
    title: "Suporte",
    description: "Seguimos disponíveis para manutenção e assistência técnica.",
    icon: "PhoneCall",
  },
];
