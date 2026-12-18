import { useGame } from "../gamecontext/GameContext";

export default function Board() {
  const { board } = useGame();
  return (
    <ul className="board">
      {board.map((hasMole, i) => (
        <Hole key={i} hasMole={hasMole} />
      ))}
    </ul>
  );
}

function Hole({ hasMole }) {
  const { whack } = useGame();
  if (hasMole) return <li onClick={whack} className="hole mole"></li>;
  return <li className="hole"></li>;
}
