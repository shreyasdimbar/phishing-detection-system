import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

// Demo credentials
const DEMO_CREDENTIALS = {
  username: "demo@phishguard",
  password: "phish123",
};

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);

  // Check for existing session on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("phishguard_user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
      setIsAuthenticated(true);
    }
  }, []);

  const login = (username, password) => {
    // Validate against demo credentials
    if (
      username === DEMO_CREDENTIALS.username &&
      password === DEMO_CREDENTIALS.password
    ) {
      const userData = {
        username: DEMO_CREDENTIALS.username,
        name: "Demo User",
        role: "Security Analyst",
        joinedDate: "2024-01-15",
      };

      setUser(userData);
      setIsAuthenticated(true);
      localStorage.setItem("phishguard_user", JSON.stringify(userData));
      return { success: true };
    }

    return { success: false, error: "Invalid username or password" };
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem("phishguard_user");
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
