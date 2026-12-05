import Link from "next/link";
import type { Experience } from "@/types/experience";
import type { FavoriteProps } from "@/types/favorites";

interface ExperienceCardProps extends FavoriteProps {
  experience: Experience;
}

export default function ExperienceCard({
  experience,
  favoriteIds,
  onToggleFavorite,
}: ExperienceCardProps) {
  const isFavorite = favoriteIds.includes(experience.id);

  return (
    <article className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
      <div className="relative">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={experience.imageUrl}
          alt={experience.title}
          className="h-48 w-full object-cover transition duration-300 hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-emerald-800 shadow-sm backdrop-blur">
          {experience.category}
        </span>
      </div>
      <div className="space-y-3 p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-stone-500">
              {experience.destination}
            </p>
            <h2 className="mt-1 text-lg font-semibold text-stone-900">
              <Link href={`/experiences/${experience.id}`}>
                {experience.title}
              </Link>
            </h2>
          </div>
          <button
            type="button"
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
              onToggleFavorite(experience.id);
            }}
            aria-pressed={isFavorite}
            aria-label={
              isFavorite ? "Quitar de favoritos" : "Agregar a favoritos"
            }
            className={`grid size-9 shrink-0 place-items-center rounded-full border text-xl transition ${
              isFavorite
                ? "border-rose-200 bg-rose-50 text-rose-600"
                : "border-stone-300 bg-white text-stone-400 hover:border-rose-300 hover:text-rose-500"
            }`}
          >
            {isFavorite ? "♥" : "♡"}
          </button>
        </div>
        <p className="text-sm text-stone-600">{experience.description}</p>
        <div className="flex items-center justify-between text-sm text-stone-700">
          <span className="font-medium text-amber-600">
            ★ {experience.rating.toFixed(1)}
          </span>
          <span className="font-bold text-stone-900">${experience.price}</span>
        </div>
      </div>
    </article>
  );
}
