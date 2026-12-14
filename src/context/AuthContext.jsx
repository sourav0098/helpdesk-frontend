import { createContext, useContext, useState, useEffect } from "react";

// Create authentication context
export const AuthContext = createContext();

// Manage authentication state
export const AuthProvider = ({ children }) => {
  // Get saved user from localStorage because we save user data during login
  // This allows us to restore the user even after a page refresh
  const [user, setUser] = useState(() => {
    return JSON.parse(localStorage.getItem("user")) || null;
  });

  // Get saved token from localStorage to maintain the login session after refresh
  const [token, setToken] = useState(() => {
    return localStorage.getItem("token") || null;
  });

  // Save user and token when they change
  useEffect(() => {
    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
    }

    if (token) {
      localStorage.setItem("token", token);
    }
  }, [user, token]);

  // Clear user and token during logout
  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
  };

  // Share authentication data with other components
  return (
    <AuthContext.Provider value={{ user, token, setUser, setToken, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Access authentication context from any component
export const useAuth = () => {
  return useContext(AuthContext);
};
