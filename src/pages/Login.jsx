import { useState } from "react";

export default function Login({ setUser }) {
  const [name, setName] = useState("");

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>🎬 StreamFlix</h1>

      <input
        placeholder="Enter your name"
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <button onClick={() => setUser(name)}>Sign In</button>
      <button onClick={() => setUser("Guest")}>Continue as Guest</button>
    </div>
  );
}