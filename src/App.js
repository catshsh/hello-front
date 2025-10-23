import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", background: "#0f172a", color: "#e2e8f0" }}>
      <div style={{ textAlign: "center" }}>
        <h1 style={{ fontSize: 48, marginBottom: 16 }}>Hello React 👋</h1>
        <p style={{ marginBottom: 24 }}>Ton environnement est prêt. Clique pour compter :</p>
        <button
          onClick={() => setCount(c => c + 1)}
          style={{ fontSize: 18, padding: "12px 20px", borderRadius: 12, border: "1px solid #334155", background: "#111827", color: "#e2e8f0", cursor: "pointer" }}
        >
          Compteur : {count}
        </button>
      </div>
    </div>
  );
}