export interface Testimonial {
  id: string;
  authorName: string;
  rating: number;
  text: string;
  relativeTime?: string;
}

export interface GoogleReviewsSummary {
  averageRating: number;
  totalReviews: number;
  reviews: Testimonial[];
  source: "google" | "fallback";
}
