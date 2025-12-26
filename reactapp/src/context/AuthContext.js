import { createContext, useContext, useState } from "react";
import { authenticateUser } from "../services/authService";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  const login = (username, password) => {
    const authUser = authenticateUser(username, password);

    if (!authUser) {
      setError("Invalid username or password");
      return false;
    }

    setUser(authUser);
    setError("");
    return true;
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout, error }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
