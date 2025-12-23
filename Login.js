import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const { login } = useContext(AuthContext);
  const nav = useNavigate();

  return (
    <div style={{ height: "100vh", display: "grid", placeItems: "center" }}>
      <div className="card">
        <h2 className="glow-text">Login</h2>
        <input
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
        <button onClick={() => { login(email); nav("/"); }}>
          Login
        </button>
      </div>
    </div>
  );
}
