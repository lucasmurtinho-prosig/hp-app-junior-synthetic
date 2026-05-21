import { useFavorites } from "../../../contexts/FavoritesContext";

export function ToggleFavoriteButton({ characterId }: { characterId: string }) {
  const { favorites, toggleFavorite } = useFavorites();
  const isFav = favorites.includes(characterId);

  return (
    <button
      onClick={() => toggleFavorite(characterId)}
      style={{
        background: "none",
        border: "none",
        cursor: "pointer",
        fontSize: 24,
        color: isFav ? "#fbbf24" : "#fff",
      }}
    >
      {isFav ? "★" : "☆"}
    </button>
  );
}
