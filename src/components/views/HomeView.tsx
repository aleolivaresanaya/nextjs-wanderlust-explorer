"use client";

import Link from "next/link";
import ExperienceCard from "@/components/ExperienceCard";
import { experiences } from "@/data/experiences";
import type { FavoriteProps } from "@/types/favorites";

export default function HomeView({
  favoriteIds,
  onToggleFavorite,
}: FavoriteProps) {
  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 pb-12 pt-8 sm:px-6 sm:pt-12 lg:px-8">
      <section className="flex min-h-[420px] flex-col justify-center rounded-3xl bg-emerald-800 px-6 py-20 text-white sm:min-h-[480px] sm:px-12">
        <p className="font-semibold text-emerald-100">Explora a tu manera</p>
        <h1 className="mt-3 max-w-2xl text-4xl font-bold sm:text-6xl">
          Encuentra tu próxima experiencia inolvidable
        </h1>
        <Link
          href="/experiences"
          className="mt-8 inline-flex rounded-full bg-white px-6 py-3 font-semibold text-emerald-800"
        >
          Explorar experiencias
        </Link>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-stone-900">
          Experiencias destacadas
        </h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {experiences.slice(0, 3).map((experience) => (
            <ExperienceCard
              key={experience.id}
              experience={experience}
              favoriteIds={favoriteIds}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
