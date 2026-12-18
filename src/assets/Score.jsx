import { useGame } from "../gamecontext/GameContext";

export default function Score() {
  const { score, stop } = useGame();

  return (
    <div className="scoreboard">
      <p>Score: {score}</p>
      <button onClick={stop}>Restart</button>
    </div>
  );
}
