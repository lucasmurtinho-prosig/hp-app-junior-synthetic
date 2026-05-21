import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { CharactersGrid } from "./-components/CharactersGrid";
import { CharactersFilters, FilterType } from "./-components/CharactersFilters";

export const Route = createFileRoute("/(characters)/")({
  component: CharactersIndexView,
});

function CharactersIndexView() {
  const [filter, setFilter] = useState<FilterType>("all");
  return (
    <>
      <CharactersFilters onChange={setFilter} />
      <CharactersGrid filter={filter} />
    </>
  );
}
