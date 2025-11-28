import "./App.css";
import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);
  const [isPinned, setIsPinned] = useState(false);

  const togglePinned = () => {
    setIsPinned(!isPinned);
  };

  return (
    <>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount((prev) => prev + 1)}>+</button>
      <button
        onClick={() => {
          setCount((prev) => prev - 1);
        }}
      >
        -
      </button>
      <button onClick={togglePinned}>{isPinned && "📌"} Pinn this!</button>
    </>
  );
}

export default App;
