import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function TopBar() {
  const { user, logout } = useAuth();

  return (
    <div style={{ padding: 10, background: "#e0e0e0", display: "flex", justifyContent: "space-between" }}>
      <div>
        <strong>{user.username}</strong> ({user.role})
        {" | "}
        <Link to="/">Home</Link>
      </div>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
