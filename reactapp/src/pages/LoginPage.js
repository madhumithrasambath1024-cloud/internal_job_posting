import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const { login, error } = useAuth();
  const navigate = useNavigate();

  const [step, setStep] = useState("SELECT_ROLE"); // SELECT_ROLE | LOGIN
  const [role, setRole] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleRoleSelect = (selectedRole) => {
    setRole(selectedRole);
    setStep("LOGIN");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const success = login(username, password);

    if (success) {
      navigate(role === "HR" ? "/hr" : "/employee");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="login-title">Internal Job Portal</h2>

        {/* STEP 1: ROLE SELECTION */}
        {step === "SELECT_ROLE" && (
          <>
            <button
              className="login-btn"
              style={{ marginBottom: "15px" }}
              onClick={() => handleRoleSelect("EMPLOYEE")}
            >
              Login as Employee
            </button>

            <button
              className="login-btn"
              style={{ background: "#2e7d32" }}
              onClick={() => handleRoleSelect("HR")}
            >
              Login as HR
            </button>
          </>
        )}

       

        {/* STEP 2: USERNAME & PASSWORD */}
        {step === "LOGIN" && (
          <form onSubmit={handleSubmit}>
            <p style={{ marginBottom: "15px", fontWeight: "600" }}>
              Login as {role}
            </p>

            {error && <div className="login-error">[Error - You need to specify the message]</div>}

            <input
              className="login-input"
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />

            <input
              className="login-input"
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button className="login-btn" type="submit">
              Login
            </button>

            <button
              type="button"
              style={{
                marginTop: "10px",
                background: "transparent",
                border: "none",
                color: "#1976d2",
                cursor: "pointer",
              }}
              onClick={() => setStep("SELECT_ROLE")}
            >
              ← Back
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
