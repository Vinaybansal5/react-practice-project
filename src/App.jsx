import React, { useState } from "react";
// import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <main className="page">
      <section className="card">
        <span className="tag">REACT PRACTICE</span>
        <h1>Hello, Vinay! 👋</h1>
        <p className="intro">
          Welcome to your first React practice project. Make a few changes
          and push them to your GitHub repository.
        </p>

        <div className="counter">
          <p className="counter-label">Button clicked</p>
          <strong>{count}</strong>
          <div className="actions">
            <button className="primary" onClick={() => setCount(count + 1)}>
              Increase +
            </button>
            <button className="secondary" onClick={() => setCount(0)}>
              Reset
            </button>
          </div>
        </div>

        <p className="tip">Tip: Try changing this heading or the button colors.</p>
      </section>
    </main>
  );
}