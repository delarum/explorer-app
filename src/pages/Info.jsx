import { useOutletContext } from "react-router-dom";

function Info() {
  const { character } = useOutletContext();

  return (
    <div>
      <p>Status: {character.status}</p>
      <p>Species: {character.species}</p>
    </div>
  );
}

export default Info;