import { Star } from "lucide-react";

type Props = {
  rating: number;
  size?: "sm" | "md" | "lg";
  showValue?: boolean;
  count?: number;
};

const sizeMap = {
  sm: "h-3.5 w-3.5",
  md: "h-4 w-4",
  lg: "h-5 w-5",
};

// Accessible star rating built from SVG icons. Two layered rows of five stars —
// a muted base and a gold overlay clipped by the rating percentage — render
// fractional ratings precisely while exposing the numeric value as text.
export function RatingStars({ rating, size = "md", showValue = true, count }: Props) {
  const pct = Math.max(0, Math.min(100, (rating / 5) * 100));
  const dim = sizeMap[size];
  const stars = (className: string) =>
    Array.from({ length: 5 }).map((_, i) => (
      <Star key={i} className={`${dim} ${className}`} strokeWidth={1.5} />
    ));

  return (
    <div className="inline-flex items-center gap-2">
      <span
        className="relative inline-flex"
        role="img"
        aria-label={`Rated ${rating.toFixed(1)} out of 5`}
      >
        <span className="flex gap-0.5 text-ink-200">{stars("fill-ink-200")}</span>
        <span
          className="absolute inset-0 flex gap-0.5 overflow-hidden text-amber-400"
          style={{ width: `${pct}%` }}
        >
          {stars("fill-amber-400")}
        </span>
      </span>
      {showValue && (
        <span className="text-sm font-semibold text-ink-900">
          {rating.toFixed(1)}
          {typeof count === "number" && (
            <span className="ml-1 font-normal text-ink-500">
              ({count.toLocaleString()})
            </span>
          )}
        </span>
      )}
    </div>
  );
}
