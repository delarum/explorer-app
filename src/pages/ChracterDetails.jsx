import { useParams, Link, Outlet } from "react-router-dom";
import { useEffect, useState } from "react";

function CharacterDetails() {
  const { id } = useParams();
  const [character, setCharacter] = useState(null);

  useEffect(() => {
    fetch(`https://rickandmortyapi.com/api/character/${id}`)
      .then(res => res.json())
      .then(data => setCharacter(data));
  }, [id]);

  if (!character) return <p>Loading...</p>;

  return (
    <div>
      <h2>{character.name}</h2>
      <img src={character.image} alt={character.name} />

      {/* Tabs */}
      <div className="flex gap-4 mt-4">
        <Link to="info">Info</Link>
        <Link to="episodes">Episodes</Link>
      </div>

      <Outlet context={{ character }} />
    </div>
  );
}

export default CharacterDetails;