import type { GoogleReviewsSummary } from "@/types/testimonial";

// Fallback intencionalmente vazio: nunca exibir depoimentos fictícios como se
// fossem avaliações reais de clientes. Enquanto GOOGLE_PLACES_API_KEY e
// GOOGLE_PLACE_ID não estiverem configurados em produção, a seção de
// depoimentos deve tratar `totalReviews === 0` mostrando um CTA para o
// perfil do Google em vez de textos inventados.
export const fallbackReviewsSummary: GoogleReviewsSummary = {
  averageRating: 0,
  totalReviews: 0,
  reviews: [],
  source: "fallback",
};
