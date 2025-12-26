import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function NavBar() {
  const { user, logout } = useAuth();

  if (!user) return null;

  return (
    <div className="top-bar">
      <strong>Internal Job Portal</strong>

      <div>
        {user.role === "EMPLOYEE" && (
          <>
            <Link to="/employee" className="nav-link">Dashboard</Link>
            <Link to="/jobs" className="nav-link">Jobs</Link>
            <Link to="/applications" className="nav-link">Applications</Link>
            <Link to="/profile" className="nav-link">Profile</Link>
          </>
        )}

        {user.role === "HR" && (
          <>
            <Link to="/hr" className="nav-link">HR Dashboard</Link>
            <Link to="/manage-jobs" className="nav-link">Jobs</Link>
            <Link to="/interviews" className="nav-link">Interviews</Link>
            <Link to="/reports" className="nav-link">Reports</Link>
          </>
        )}

        <button onClick={logout} className="logout-btn">Logout</button>
      </div>
    </div>
  );
}
