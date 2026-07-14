import { Button } from "@/components/ui/button";
import { Icon } from "@/components/shared/icon";
import { BackgroundVideo } from "@/components/shared/background-video";
import { SectionHeading } from "@/components/shared/section-heading";
import { StarRating } from "@/components/shared/star-rating";
import { business } from "@/data/business";
import { fetchGoogleReviews } from "@/services/google-reviews";

export async function Testimonials() {
  const reviews = await fetchGoogleReviews();
  const googleSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${business.name} ${business.address.city} ${business.address.state}`
  )}`;

  return (
    <section className="relative isolate overflow-hidden bg-white py-20 sm:py-24">
      <BackgroundVideo
        src="/videos/fundo-cards.mp4"
        image="/images/fundo-cards.jpg"
        overlayClassName="bg-white/93"
      />
      <div className="container-site relative">
        <SectionHeading
          eyebrow="Depoimentos"
          title="O que dizem sobre a Simone Piscinas"
          align="center"
          className="mx-auto"
        />

        {reviews.totalReviews > 0 ? (
          <>
            <div className="mt-6 flex flex-col items-center gap-2">
              <StarRating rating={reviews.averageRating} starClassName="size-6" />
              <p className="text-sm text-ink-500">
                {reviews.averageRating.toFixed(1)} de 5 · {reviews.totalReviews}{" "}
                avaliações no Google
              </p>
            </div>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {reviews.reviews.slice(0, 6).map((review) => (
                <div key={review.id} className="rounded-2xl border border-border p-6">
                  <Icon name="Quote" className="size-6 text-amber-500" aria-hidden="true" />
                  <StarRating rating={review.rating} className="mt-3" />
                  <p className="mt-3 text-sm leading-relaxed text-ink-700">
                    &ldquo;{review.text}&rdquo;
                  </p>
                  <p className="mt-4 text-sm font-semibold text-ink-950">
                    {review.authorName}
                  </p>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="mx-auto mt-10 max-w-md rounded-2xl border border-dashed border-border p-10 text-center">
            <Icon name="Star" className="mx-auto size-8 text-amber-500" aria-hidden="true" />
            <p className="mt-4 text-sm leading-relaxed text-ink-500">
              Confira as avaliações reais de clientes da Simone Piscinas
              diretamente no perfil do Google.
            </p>
            <Button
              variant="outline"
              className="mt-5"
              render={
                <a href={googleSearchUrl} target="_blank" rel="noopener noreferrer" />
              }
            >
              Ver Avaliações no Google
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
