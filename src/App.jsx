import { useGame } from "./gamecontext/GameContext";
import Welcome from "./assets/Welcome";
import Score from "./assets/Score";
import Board from "./assets/Board";

export default function App() {
  const { playing } = useGame();
  return (
    <>
      <h1>Whack a Mole</h1>
      {playing ? (
        <>
          <Score />
          <Board />
        </>
      ) : (
        <Welcome />
      )}
    </>
  );
}
