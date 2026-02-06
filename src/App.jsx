import React, { useMemo, useState } from "react";
import "./App.css";
import { useTheme } from "./hooks/useTheme";
import ThemeToggle from "./components/ThemeToggle";

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (const [a, b, c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line: [a, b, c] };
    }
  }

  return { winner: null, line: null };
}

export default function App() {
  const { mode, setMode } = useTheme();

  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  const { winner, line } = useMemo(() => calculateWinner(squares), [squares]);
  const isDraw = !winner && squares.every((s) => s !== null);

  const statusText = winner
    ? `Winner: ${winner}`
    : isDraw
    ? "Draw!"
    : `Next player: ${xIsNext ? "X" : "O"}`;

  function handleSquareClick(index) {
    if (squares[index] || winner) return;

    const next = squares.slice();
    next[index] = xIsNext ? "X" : "O";
    setSquares(next);
    setXIsNext((v) => !v);
  }

  function restartGame() {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  }

  const isFreshBoard = squares.every((s) => s === null);

  return (
    <div className="page">
      <div className="card">
        <header className="header">
          <div>
            <h1 className="title">Tic-Tac-Toe</h1>
            <p className="subtitle">Two players, same device</p>
          </div>

          <div className="headerRight">
            <ThemeToggle mode={mode} setMode={setMode} />
          </div>
        </header>

        <div className="status" aria-live="polite">
          {statusText}
        </div>

        <div className="board" role="grid" aria-label="Tic-Tac-Toe board">
          {squares.map((value, idx) => {
            const isWinningSquare = line?.includes(idx) ?? false;

            return (
              <button
                key={idx}
                type="button"
                className={`square ${isWinningSquare ? "win" : ""}`}
                onClick={() => handleSquareClick(idx)}
                aria-label={`Square ${idx + 1}${value ? `, ${value}` : ""}`}
              >
                {value}
              </button>
            );
          })}
        </div>

        <div className="controls">
          <button type="button" className="btn" onClick={restartGame}>
            Restart
          </button>

          <button
            type="button"
            className="btn btnPrimary"
            onClick={restartGame}
            disabled={!winner && !isDraw && isFreshBoard}
            title="Starts a fresh game without refreshing the page"
          >
            New game
          </button>
        </div>

        <footer className="hint">Tip: X always starts after a restart.</footer>
      </div>
    </div>
  );
}
