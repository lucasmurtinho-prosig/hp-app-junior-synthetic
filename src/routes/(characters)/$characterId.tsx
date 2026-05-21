import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/(characters)/$characterId")({
  component: CharacterDetail,
});

function CharacterDetail() {
  const { characterId } = Route.useParams();
  const [character, setCharacter] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const url = `${import.meta.env.VITE_HARRY_POTTER_API_URL}/character/${characterId}`;
    fetch(url)
      .then((r) => r.json())
      .then((data) => {
        setCharacter(data[0]);
        setLoading(false);
      });
  }, [characterId]);

  if (loading) return <div style={{ padding: 20 }}>Loading...</div>;

  return (
    <div style={{ padding: 20, color: "#fff" }}>
      <Link to="/" style={{ color: "#fbbf24" }}>
        ← Back
      </Link>
      <h1 style={{ fontSize: 32, marginTop: 20 }}>{character.name}</h1>
      <img
        src={character.image}
        alt={character.name}
        style={{ width: 200, marginTop: 20 }}
      />
      <div style={{ marginTop: 20 }}>
        <h2>Basic Information</h2>
        <p>Species: {character.species}</p>
        <p>Gender: {character.gender}</p>
        <p>Date of Birth: {character.dateOfBirth}</p>
        <p>Ancestry: {character.ancestry}</p>
        <p>Eye Color: {character.eyeColour}</p>
        <p>Hair Color: {character.hairColour}</p>

        <h2>Magical Information</h2>
        <p>Wizard: {character.wizard ? "Yes" : "No"}</p>
        <p>Patronus: {character.patronus}</p>

        <h2>Hogwarts</h2>
        <p>Student: {character.hogwartsStudent ? "Yes" : "No"}</p>
        <p>Staff: {character.hogwartsStaff ? "Yes" : "No"}</p>

        <h2>Portrayed By</h2>
        <p>{character.actor}</p>
      </div>
    </div>
  );
}
