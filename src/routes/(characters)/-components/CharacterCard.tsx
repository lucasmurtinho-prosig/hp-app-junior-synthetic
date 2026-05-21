import { Link } from "@tanstack/react-router";
import { cn } from "@lib/utils";
import { Character } from "@lib/constants/characters";
import { ToggleFavoriteButton } from "./ToggleFavoriteButton";

type CharacterCardProps = {
  character: Character;
  className?: string;
};

export const CharacterCard = ({ character, className }: CharacterCardProps) => {
  return (
    <Link
      to="/$characterId"
      params={{ characterId: character.id }}
      className={cn(
        "relative isolate flex h-87.5 flex-col justify-end overflow-hidden rounded-2xl px-3 py-6 shadow-md shadow-zinc-950",
        className
      )}
    >
      <img
        src={character.image || undefined}
        alt={character.name}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-linear-to-t from-gray-950 via-stone-900/20"></div>
      <div style={{ position: "absolute", top: 8, right: 8, zIndex: 20 }}>
        <ToggleFavoriteButton characterId={character.id} />
      </div>
      <h3 className="z-10 font-light tracking-wide">{character.name}</h3>
    </Link>
  );
};
