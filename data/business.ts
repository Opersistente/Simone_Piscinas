import type { BusinessInfo } from "@/types/business";

const fullAddress =
  "R. São Pedro, 15, São Luiz, Brusque - SC, 88351-400";

export const business: BusinessInfo = {
  name: "Simone Piscinas",
  tagline: "Piscinas, spas e área de lazer premium em Brusque - SC.",
  foundedYear: 2019,
  yearsOfExperience: 25,
  phoneDisplay: "(47) 3087-5085",
  whatsappNumber: "554730875085",
  address: {
    street: "R. São Pedro, 15",
    neighborhood: "São Luiz",
    city: "Brusque",
    state: "SC",
    zip: "88351-400",
    country: "BR",
    reference: "Próximo ao Casarão Garibaldi",
  },
  hours: [
    { days: "Segunda a Sexta-feira", hours: "08:00–12:00, 13:30–18:00" },
    { days: "Sábados", hours: "08:00–12:00" },
    { days: "Domingos", hours: "Fechado" },
  ],
  social: {
    instagram: "https://www.instagram.com/simonepiscinas/",
  },
  mapEmbedSrc: `https://www.google.com/maps?q=${encodeURIComponent(
    fullAddress
  )}&output=embed`,
  mapDirectionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    fullAddress
  )}`,
};
