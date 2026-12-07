
import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function getWorkerMessage() {
    setLoading(true);

    try {
      const response = await fetch("/api/message");
      const data = await response.json();

      setMessage(data.message);
    } catch (error) {
      setMessage("Something went wrong");
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container">
      <h1>React Counter - Demo</h1>

      <h2>{count}</h2>

      <div className="buttons">
        <button onClick={() => setCount(c => c - 1)}>
          Decrement
        </button>

        <button onClick={() => setCount(c => c + 1)}>
          Increment
        </button>

        <button onClick={() => setCount(0)}>
          Reset
        </button>
      </div>

      <hr />

      <button onClick={() => setCount(100)}>
        Set Count to 100
      </button>

      <hr />

      <button onClick={getWorkerMessage} disabled={loading}>
        {loading ? "Loading..." : "Get Worker Message"}
      </button>

      <p>{message}</p>
    </div>
  );
}

export default App;
