
import { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Employee");

  const { login, user } = useAuth();
  const navigate = useNavigate();

  if (user) {
    return (
      <Navigate
        to={user.role === "HR" ? "/hr/dashboard" : "/employee/dashboard"}
      />
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    if (username && password) {
      login(username, password, role);

      role === "Employee"
        ? navigate("/employee/dashboard")
        : navigate("/hr/dashboard");
    }
  };

  return (
    <div className="login-container">
      <h2>Internal Job Portal</h2>

      <form onSubmit={handleSubmit} className="login-form">
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="Employee">Employee</option>
          <option value="HR">HR</option>
        </select>

        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default Login;
