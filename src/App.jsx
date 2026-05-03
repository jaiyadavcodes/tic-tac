import { useState } from "react";
import "./app.css";

function Box({ value, onSquareclick }) {
  return (
    <span
      className={`box ${value ? value.toLowerCase() : ""}`}
      onClick={() => { onSquareclick(); }}
    >
      {value}
    </span>
  );
}

function checkwinner(count) {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6],
  ];

  for (let [a, b, c] of lines) {
    if (count[a] && count[a] === count[b] && count[a] === count[c]) {
      return `${count[a]} wins!`;
    }
  }
  return null;
}

function App() {
  const [count, setCount] = useState(Array(9).fill(null));
  const [isXturn, setIsXturn] = useState(true);
  const [trun, setTrun] = useState(0);

  let winner = checkwinner(count);

  if (trun === 9 && !winner) {
    winner = "It's a Draw!";
  }

  function set(i) {
    if (count[i] || checkwinner(count)) return;

    const copycount = count.slice();
    copycount[i] = isXturn ? "X" : "O";

    setCount(copycount);
    setIsXturn(!isXturn);
    setTrun(trun + 1);
  }

  return (
    <div className="app">
      <h1 className="greating">Let's Play Tic Tac Toe</h1>

      <button className="reset" onClick={() => { setCount(Array(9).fill(null)); setTrun(0); setIsXturn(true); }}>
        Reset
      </button>

      <div className="board">
        <div className="row">
          <Box value={count[0]} onSquareclick={() => { set(0); }} />
          <Box value={count[1]} onSquareclick={() => { set(1); }} />
          <Box value={count[2]} onSquareclick={() => { set(2); }} />
        </div>
        <div className="row">
          <Box value={count[3]} onSquareclick={() => { set(3); }} />
          <Box value={count[4]} onSquareclick={() => { set(4); }} />
          <Box value={count[5]} onSquareclick={() => { set(5); }} />
        </div>
        <div className="row">
          <Box value={count[6]} onSquareclick={() => { set(6); }} />
          <Box value={count[7]} onSquareclick={() => { set(7); }} />
          <Box value={count[8]} onSquareclick={() => { set(8); }} />
        </div>
      </div>

      {winner ? (
        <div className="winner">{winner}</div>
      ) : (
        <div className="turn">{isXturn ? "X" : "O"}'s Turn</div>
      )}
    </div>
  );
}

export default App;