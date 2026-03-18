import { useOutletContext } from "react-router-dom";

function Info() {
  const { character } = useOutletContext();

  return (
    <div>
      <p className="text-xl">Status: {character.status}</p>
      <p className="text-xl">Species: {character.species}</p>
    </div>
  );
}

export default Info;