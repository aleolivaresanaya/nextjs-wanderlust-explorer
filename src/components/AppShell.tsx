"use client";

import { useCallback, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";
import ExperienceDetailView from "@/components/views/ExperienceDetailView";
import ExperiencesView from "@/components/views/ExperiencesView";
import FavoritesView from "@/components/views/FavoritesView";
import HomeView from "@/components/views/HomeView";
import ProfileView from "@/components/views/ProfileView";
import type { FavoriteProps } from "@/types/favorites";

interface AppShellProps {
  children: ReactNode;
}

export default function AppShell({ children }: AppShellProps) {
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const pathname = usePathname();

  const onToggleFavorite = useCallback((id: string) => {
    setFavoriteIds((current) =>
      current.includes(id)
        ? current.filter((favoriteId) => favoriteId !== id)
        : [...current, id],
    );
  }, []);

  const favoriteProps: FavoriteProps = { favoriteIds, onToggleFavorite };

  let content: ReactNode;

  if (pathname === "/") {
    content = <HomeView {...favoriteProps} />;
  } else if (pathname === "/experiences") {
    content = <ExperiencesView {...favoriteProps} />;
  } else if (pathname.startsWith("/experiences/")) {
    content = <ExperienceDetailView {...favoriteProps} />;
  } else if (pathname === "/favorites") {
    content = <FavoritesView {...favoriteProps} />;
  } else if (pathname === "/profile") {
    content = <ProfileView {...favoriteProps} />;
  } else {
    content = children;
  }

  return (
    <>
      <Navbar favoriteIds={favoriteIds} />
      <main className="flex-1">{content}</main>
    </>
  );
}
