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
      <h2 className="text-3xl bold">{character.name}</h2>

      <img src={character.image} alt={character.name} className="w-60 rounded-lg mt-4"/>
      <div className="flex gap-4 mt-4">
        <Link to="info" className="text-2xl text-shadow-emerald-500">Info</Link>
        <Link to="episodes" className="text-2xl text-teal-700">Episodes</Link>
      </div>

      <Outlet context={{ character }} />
    </div>
  );
}

export default CharacterDetails;