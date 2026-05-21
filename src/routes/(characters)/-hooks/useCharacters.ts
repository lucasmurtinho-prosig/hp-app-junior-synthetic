import { useQuery } from "@tanstack/react-query";
import { fetchCharacters } from "@lib/api/characters";
import { useAppStore } from "@lib/hooks/useAppStore";
import { Character } from "@lib/constants/characters";
import { useFavorites } from "../../../contexts/FavoritesContext";
import { FilterType } from "../-components/CharactersFilters";

export const useCharacters = (filter: FilterType = "all") => {
  const { preferredHouse } = useAppStore();
  const { favorites } = useFavorites();
  const { data, ...rest } = useQuery<Character[]>({
    queryKey: ["characters"],
    queryFn: () => fetchCharacters(preferredHouse),
    staleTime: Infinity,
  });

  let characters = data?.filter((character) => character.image) || [];

  if (filter === "students") {
    characters = characters.filter((c: any) => c.hogwartsStudent);
  } else if (filter === "staff") {
    characters = characters.filter((c: any) => c.hogwartsStaff);
  } else if (filter === "favorite") {
    characters = characters.filter((c: any) => favorites.includes(c.id));
  }

  return {
    characters,
    ...rest,
  };
};
