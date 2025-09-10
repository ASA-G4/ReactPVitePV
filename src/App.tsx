import { useState } from "react";
import "./App.css";
import OIP from "./assets/OIP.jpeg"; // tu imagen

function App() {
  const [count, setCount] = useState<number>(0);
  const [showOptions, setShowOptions] = useState<boolean>(false);

  // función para enviar mensaje a WhatsApp
  const sendWhatsApp = (option: string) => {
    const phoneNumber = "525648186134"; // número sin "+"
    const message = `Hola, seleccioné la ${option}`;
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      message
    )}`;
    window.open(url, "_blank"); // abre WhatsApp en nueva pestaña
  };

  return (
    <div style={{ marginTop: "3cm", textAlign: "center" }}>
      <h1 className="title-with-image">
        <img src={OIP} alt="icono" className="logo" />
        ¡Hola Mundo desde React + TS en StackBlitz! 👋
      </h1>

      <p>Has hecho clic {count} veces</p>
      <button onClick={() => setCount(count + 1)}>Haz clic aquí</button>

      <div style={{ marginTop: "30px" }}>
        {/* Botón de opciones */}
        <button onClick={() => setShowOptions(!showOptions)}>Opciones</button>

        {/* Menú desplegable */}
        {showOptions && (
          <div
            style={{
              marginTop: "10px",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
              alignItems: "center",
            }}
          >
            <button onClick={() => sendWhatsApp("opcion1")}>Opción 1</button>
            <button onClick={() => sendWhatsApp("opcion2")}>Opción 2</button>
            <button onClick={() => sendWhatsApp("opcion3")}>Opción 3</button>
            <button onClick={() => sendWhatsApp("opcion4")}>Opción 4</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
