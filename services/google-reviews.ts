import type { GoogleReviewsSummary } from "@/types/testimonial";
import { fallbackReviewsSummary } from "@/data/testimonials";

const PLACES_API_URL =
  "https://maps.googleapis.com/maps/api/place/details/json";

interface GooglePlaceReview {
  author_name: string;
  rating: number;
  text: string;
  relative_time_description: string;
  time: number;
}

interface GooglePlaceDetailsResponse {
  status: string;
  result?: {
    rating?: number;
    user_ratings_total?: number;
    reviews?: GooglePlaceReview[];
  };
}

/**
 * Busca a avaliação média e os depoimentos do Google Business Profile.
 * Retorna o fallback vazio (nunca dados fictícios) se as credenciais não
 * estiverem configuradas ou a chamada falhar.
 */
export async function fetchGoogleReviews(): Promise<GoogleReviewsSummary> {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;

  if (!apiKey || !placeId) {
    return fallbackReviewsSummary;
  }

  const url = new URL(PLACES_API_URL);
  url.searchParams.set("place_id", placeId);
  url.searchParams.set("fields", "rating,user_ratings_total,reviews");
  url.searchParams.set("language", "pt-BR");
  url.searchParams.set("key", apiKey);

  try {
    const response = await fetch(url.toString(), {
      next: { revalidate: 3600 },
    });

    if (!response.ok) return fallbackReviewsSummary;

    const data = (await response.json()) as GooglePlaceDetailsResponse;
    if (data.status !== "OK" || !data.result) return fallbackReviewsSummary;

    const { rating, user_ratings_total, reviews } = data.result;

    return {
      averageRating: rating ?? 0,
      totalReviews: user_ratings_total ?? 0,
      source: "google",
      reviews: (reviews ?? []).map((review) => ({
        id: `${review.time}-${review.author_name}`,
        authorName: review.author_name,
        rating: review.rating,
        text: review.text,
        relativeTime: review.relative_time_description,
      })),
    };
  } catch {
    return fallbackReviewsSummary;
  }
}
