import { Icon } from "@/components/shared/icon";
import { cn } from "@/lib/utils";

interface StarRatingProps {
  rating: number;
  className?: string;
  starClassName?: string;
}

export function StarRating({ rating, className, starClassName }: StarRatingProps) {
  const rounded = Math.round(rating);

  return (
    <div
      role="img"
      aria-label={`${rating} de 5 estrelas`}
      className={cn("flex items-center gap-0.5", className)}
    >
      {Array.from({ length: 5 }).map((_, index) => (
        <Icon
          key={index}
          name="Star"
          aria-hidden="true"
          className={cn(
            "size-4",
            index < rounded
              ? "fill-amber-500 text-amber-500"
              : "fill-transparent text-neutral-300",
            starClassName
          )}
        />
      ))}
    </div>
  );
}
