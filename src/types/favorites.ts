export interface FavoriteProps {
  favoriteIds: string[];
  onToggleFavorite: (id: string) => void;
}
