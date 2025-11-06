import React, { createContext, useContext, useEffect, useState } from "react";
import api from "../api/api";

// 💡 Define types for user info and context
interface User {
  username: string;
  email?: string;
}

interface AuthContextType {
  isAuthenticated: boolean | null; // null while checking session
  user: User | null;
  refresh: () => Promise<void>;    // re-fetch user info
  logout: () => Promise<void>;     // handle logout
}

// Default context value (used before provider initializes)
const AuthContext = createContext<AuthContextType>({
  isAuthenticated: null,
  user: null,
  refresh: async () => {},
  logout: async () => {},
});

// 💡 Provider component
export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [user, setUser] = useState<User | null>(null);

  // ✅ Fetch currently logged-in user
  const fetchUser = async () => {
    try {
      const res = await api.get("/users/userinfo");
      setUser(res.data);
      setIsAuthenticated(true);
    } catch {
      setUser(null);
      setIsAuthenticated(false);
    }
  };

  // ✅ Log out from backend and clear state
  const logout = async () => {
    try {
      await api.post("/logout");
    } catch (err) {
      console.warn("Logout failed:", err);
    } finally {
      setIsAuthenticated(false);
      setUser(null);
    }
  };

  // ✅ Run once on mount to restore session
  useEffect(() => {
    fetchUser();
  }, []);

  // ✅ Show loading screen until session check completes
  if (isAuthenticated === null) {
    return (
      <div style={styles.loadingContainer}>
        <div style={styles.spinner} />
        <p>Loading your dashboard...</p>
      </div>
    );
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, refresh: fetchUser, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Hook to access auth state anywhere in app
export const useAuthContext = () => useContext(AuthContext);

// ✅ Simple inline loading spinner styles
const styles: { [key: string]: React.CSSProperties } = {
  loadingContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    height: "100vh",
    color: "#444",
    fontFamily: "system-ui, sans-serif",
  },
  spinner: {
    width: "40px",
    height: "40px",
    border: "4px solid #ccc",
    borderTopColor: "#007bff",
    borderRadius: "50%",
    animation: "spin 0.8s linear infinite",
    marginBottom: "12px",
  },
};
