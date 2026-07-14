import { business } from "@/data/business";

interface BuildWhatsAppLinkOptions {
  message: string;
}

export function buildWhatsAppLink({ message }: BuildWhatsAppLinkOptions): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${business.whatsappNumber}?text=${encoded}`;
}

export const whatsappMessages = {
  generic:
    "Olá! Vim pelo site da Simone Piscinas e gostaria de mais informações.",
  orcamento: (context?: string) =>
    `Olá! Vim pelo site da Simone Piscinas e gostaria de solicitar um orçamento${
      context ? ` de ${context}` : ""
    }.`,
  servico: (serviceName: string) =>
    `Olá! Vim pelo site da Simone Piscinas e tenho interesse em ${serviceName}.`,
  produto: (productName: string) =>
    `Olá! Vim pelo site da Simone Piscinas e gostaria de saber mais sobre ${productName}.`,
  contato:
    "Olá! Vim pelo site da Simone Piscinas e gostaria de falar com a equipe.",
};
