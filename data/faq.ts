import type { FaqItem } from "@/types/business";

export const faqItems: FaqItem[] = [
  {
    question: "Quanto tempo leva para construir uma piscina?",
    answer:
      "O prazo varia conforme o tipo de piscina e a complexidade do projeto. Piscinas de fibra costumam ser instaladas em poucos dias, enquanto piscinas de alvenaria levam mais tempo por envolverem etapas de obra civil. Definimos um prazo claro já no orçamento.",
    page: "piscinas",
  },
  {
    question: "Qual a diferença entre piscina de fibra e de alvenaria?",
    answer:
      "A piscina de fibra é pré-moldada e instalada de forma mais rápida, com formatos padronizados. A de alvenaria é construída sob medida no local, com liberdade total de formato e tamanho, mas com prazo de execução maior.",
    page: "piscinas",
  },
  {
    question: "Vocês fazem manutenção de piscinas que não foram construídas por vocês?",
    answer:
      "Sim. Nossa equipe realiza manutenção preventiva e assistência técnica em piscinas de qualquer construtora ou fabricante.",
    page: "piscinas",
  },
  {
    question: "Qual a diferença entre um spa e uma banheira de hidromassagem?",
    answer:
      "O spa costuma ter maior capacidade, permitindo o uso por mais pessoas ao mesmo tempo, geralmente instalado em área externa. A banheira de hidromassagem é individual ou para casal, normalmente instalada dentro de casa.",
    page: "spas",
  },
  {
    question: "Com que frequência preciso tratar a água da piscina?",
    answer:
      "O ideal é verificar o pH e os níveis de cloro pelo menos uma vez por semana, ajustando conforme o uso e as condições climáticas. Nossa equipe orienta a rotina ideal para o seu caso.",
    page: "produtos",
  },
  {
    question: "Vocês entregam produtos químicos ou só vendem na loja?",
    answer:
      "Trabalhamos com retirada na loja em Brusque. Fale com a nossa equipe pelo WhatsApp para confirmar disponibilidade dos produtos que você precisa.",
    page: "produtos",
  },
  {
    question: "Como funciona o orçamento?",
    answer:
      "Você pode solicitar um orçamento pelo site ou diretamente pelo WhatsApp. Reunimos as informações do seu projeto, agendamos uma visita quando necessário e enviamos uma proposta detalhada.",
    page: "home",
  },
];

export function getFaqByPage(page: FaqItem["page"]): FaqItem[] {
  return faqItems.filter((item) => item.page === page || item.page === "home");
}
