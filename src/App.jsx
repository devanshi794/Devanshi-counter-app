import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(() => {
    return Number(localStorage.getItem("count")) || 0;
  });

  useEffect(() => {
    localStorage.setItem("count", count);
  }, [count]);

  return (
    <div className="container">
      <div className="box">
        <h1>Counter</h1>
        <h2>{count}</h2>

        <button onClick={() => setCount(count + 1)}>
          Increment
        </button>

        <br /><br />

        <button
          onClick={() =>
            setCount(count > 0 ? count - 1 : 0)
          }
        >
          Decrement
        </button>
      </div>
    </div>
  );
}

export default App;