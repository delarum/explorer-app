import { useOutletContext } from "react-router-dom";

function Info() {
  const { character } = useOutletContext();

  return (
    <div>
      <p className="text-2xl">Status: {character.status}</p>
      <p className="text-2xl">Species: {character.species}</p>
    </div>
  );
}

export default Info;