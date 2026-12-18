import { createContext, useContext, useState } from "react";

const NUM_HOLES = 9;

const GameContext = createContext();

export function GameProvider({ children }) {
  const [board, setBoard] = useState(makeBoard());
  const [score, setScore] = useState(0);
  const [highScores, setHighScores] = useState([]);
  const [playing, setPlaying] = useState(false);

  const whack = () => {
    setBoard(makeBoard(board));
    setScore(score + 1);
  };

  const start = () => {
    setScore(0);
    setBoard(makeBoard());
    setPlaying(true);
  };

  const stop = () => {
    setPlaying(false);

    const newScores = [...highScores, score].sort((a, z) => z - a);
    setHighScores(newScores.slice(0, 5));
  };

  const value = {
    board,
    score,
    highScores,
    playing,
    whack,
    start,
    stop,
  };
  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame() {
  const context = useContext(GameContext);
  if (!context) throw Error("Game context must be used within GameProvider.");
  return context;
}

function makeBoard(board = Array(NUM_HOLES).fill(false)) {
  const holes = board.reduce((holes, isMole, i) => {
    if (!isMole) holes.push(i);
    return holes;
  }, []);
  const mole = holes[Math.floor(Math.random() * holes.length)];

  const newBoard = Array(NUM_HOLES).fill(false);
  newBoard[mole] = true;
  return newBoard;
}
