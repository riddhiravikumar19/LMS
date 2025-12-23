import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { logout } = useContext(AuthContext);

  return (
    <nav style={{ padding: 20, display: "flex", gap: 20 }}>
      <Link to="/" className="glow-text">Dashboard</Link>
      <Link to="/courses" className="glow-text">Courses</Link>
      <Link to="/progress" className="glow-text">Progress</Link>
      <Link to="/certificates" className="glow-text">Certificates</Link>
      <button onClick={logout} style={{ marginLeft: "auto" }}>
        Logout
      </button>
    </nav>
  );
}


