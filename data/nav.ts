import type { NavItem } from "@/types/nav";

export const mainNav: NavItem[] = [
  { label: "Início", href: "/" },
  { label: "Empresa", href: "/empresa" },
  {
    label: "Serviços",
    href: "/piscinas",
    children: [
      { label: "Piscinas", href: "/piscinas" },
      { label: "Spas", href: "/spas" },
      { label: "Tratamento de Água", href: "/tratamento-de-agua" },
      { label: "Manutenção", href: "/manutencao" },
    ],
  },
  { label: "Produtos", href: "/produtos" },
  { label: "Galeria", href: "/galeria" },
  { label: "Blog", href: "/blog" },
  { label: "Contato", href: "/contato" },
];

export const footerNav: NavItem[] = [
  { label: "Início", href: "/" },
  { label: "Empresa", href: "/empresa" },
  { label: "Piscinas", href: "/piscinas" },
  { label: "Spas", href: "/spas" },
  { label: "Produtos", href: "/produtos" },
  { label: "Tratamento de Água", href: "/tratamento-de-agua" },
  { label: "Manutenção", href: "/manutencao" },
  { label: "Galeria", href: "/galeria" },
  { label: "Blog", href: "/blog" },
  { label: "Contato", href: "/contato" },
  { label: "Orçamento", href: "/orcamento" },
];

export const legalNav: NavItem[] = [
  { label: "Política de Privacidade", href: "/politica-de-privacidade" },
];
