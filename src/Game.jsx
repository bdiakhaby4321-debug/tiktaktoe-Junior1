import { useState } from "react";

const LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

function getWinner(squares) {
  for (const [a, b, c] of LINES)
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c])
      return { who: squares[a], line: [a, b, c] };
  return null;
}

function Square({ value, onClick, isWinning }) {
  return (
    <button
      className={`cell ${value ? value.toLowerCase() : ""} ${isWinning ? "win" : ""}`}
      onClick={onClick}
    >
      {value}
    </button>
  );
}

export default function Game() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xTurn, setXTurn] = useState(true);

  const result = getWinner(squares);
  const isDraw = !result && squares.every(Boolean);

  function handleClick(i) {
    if (result || squares[i]) return;
    const next = squares.slice();
    next[i] = xTurn ? "X" : "O";
    setSquares(next);
    setXTurn(!xTurn);
  }

  function reset() {
    setSquares(Array(9).fill(null));
    setXTurn(true);
  }

  let status;
  if (result)      status = `Winner: ${result.who}`;
  else if (isDraw) status = "Draw!";
  else             status = `Next: ${xTurn ? "X" : "O"}`;

  return (
    <div className="wrapper">
      <h1>Tic-Tac-Toe</h1>
      <p className="status">{status}</p>
      <div className="board">
        {squares.map((val, i) => (
          <Square
            key={i}
            value={val}
            onClick={() => handleClick(i)}
            isWinning={result?.line.includes(i)}
          />
        ))}
      </div>
      <button className="restart" onClick={reset}>Restart</button>
    </div>
  );
}
