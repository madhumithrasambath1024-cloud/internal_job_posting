
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const NavBar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  // Hide navbar on login page
  if (!user || location.pathname === "/") return null;

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar">
      <span className="welcome">Welcome, {user.username}</span>

      <div className="nav-links">
        {/* EMPLOYEE LINKS */}
        {user.role === "Employee" && (
          <>
            <Link className="nav-btn" to="/employee/dashboard">Dashboard</Link>
            <Link className="nav-btn" to="/employee/profile">Profile</Link>
            <Link className="nav-btn" to="/employee/applications">Applications</Link>
          </>
        )}

        {/* HR LINKS */}
        {user.role === "HR" && (
          <>
            <Link className="nav-btn" to="/hr/dashboard">Dashboard</Link>
            <Link className="nav-btn" to="/hr/jobs">Manage Jobs</Link>
            <Link className="nav-btn" to="/hr/reports">View Reports</Link> {/* ✅ ADDED */}
          </>
        )}
      </div>

      <button className="logout-btn" onClick={handleLogout}>
        Logout
      </button>
    </nav>
  );
};

export default NavBar;
