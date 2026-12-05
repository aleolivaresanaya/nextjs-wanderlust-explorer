"use client";

import type { FavoriteProps } from "@/types/favorites";
import Link from "next/link";

export default function ProfileView({ favoriteIds }: FavoriteProps) {
  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <div className="rounded-3xl bg-white p-8 shadow-sm">
        <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
          <div className="grid size-20 place-items-center rounded-full bg-emerald-700 text-2xl font-bold text-white">
            AV
          </div>
          <div>
            <p className="text-sm font-medium text-emerald-700">Viajero explorador</p>
            <h1 className="mt-1 text-3xl font-bold text-stone-900">
              Alex Viajero
            </h1>
            <p className="mt-1 text-stone-600">alex@wanderlust.example</p>
          </div>
        </div>
        <div className="mt-8 rounded-2xl bg-emerald-50 p-6">
          <p className="text-sm text-emerald-700">Experiencias guardadas</p>
          <p className="mt-1 text-4xl font-bold text-emerald-900">
            {favoriteIds.length}
          </p>
        </div>
        <Link
          href="/favorites"
          className="mt-6 inline-flex rounded-full bg-emerald-700 px-5 py-3 font-semibold text-white transition hover:bg-emerald-800"
        >
          Ver mis favoritos
        </Link>
      </div>
    </div>
  );
}
