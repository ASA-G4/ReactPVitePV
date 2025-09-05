import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState<number>(0);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1 className="title">
        ¡Hola Mundo desde React + TS en StackBlitz! 👋
      </h1>
      <p className="title">Has hecho clic {count} veces</p>
      <button
        onClick={() => setCount(count + 1)}
        style={{
          padding: "10px 20px",
          fontSize: "16px",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        Haz clic aquí
      </button>
    </div>
  );
}

export default App;
