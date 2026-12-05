"use client";

import Link from "next/link";
import ExperienceCard from "@/components/ExperienceCard";
import { experiences } from "@/data/experiences";
import type { FavoriteProps } from "@/types/favorites";

export default function FavoritesView(props: FavoriteProps) {
  const favorites = experiences.filter((experience) =>
    props.favoriteIds.includes(experience.id),
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-stone-900">Mis favoritos</h1>
      {favorites.length > 0 ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {favorites.map((experience) => (
            <ExperienceCard
              key={experience.id}
              experience={experience}
              {...props}
            />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-dashed border-stone-300 bg-white p-10 text-center">
          <p className="text-stone-600">Aún no has guardado experiencias.</p>
          <Link
            href="/experiences"
            className="mt-4 inline-block font-semibold text-emerald-700"
          >
            Descubrir experiencias
          </Link>
        </div>
      )}
    </div>
  );
}
