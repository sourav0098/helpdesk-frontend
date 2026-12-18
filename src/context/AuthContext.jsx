
import { createContext, useContext, useState, useEffect } from "react";

// Create authentication context
export const AuthContext = createContext();

// Read the expiry time from the JWT
const getTokenExpiry = (token) => {
  try {
    // A JWT has three parts: Header.Payload.Signature
    // We need the second part (index 1), which contains the payload.
    const payload = token.split(".")[1];

    // JWT uses Base64URL encoding instead of normal Base64.
    // Replace URL-safe characters with normal Base64 characters.
    const base64 = payload
      .replace(/-/g, "+")
      .replace(/_/g, "/");

    // Decode the Base64 string into readable JSON text.
    // JSON.parse() converts that text into a JavaScript object.
    const decodedPayload = JSON.parse(atob(base64));

    // The JWT "exp" property stores the expiration time in seconds.
    // Date.now() returns the current time in milliseconds.
    // Multiply by 1000 to convert seconds into milliseconds.
    return decodedPayload.exp * 1000;
  } catch {
    // Return null if the token is invalid or cannot be decoded.
    return null;
  }
};

// Manage authentication state
export const AuthProvider = ({ children }) => {
  // Restore saved user information from localStorage.
  // This keeps the user logged in after refreshing the page.
  const [user, setUser] = useState(() => {
    return JSON.parse(localStorage.getItem("user")) || null;
  });

  // Restore the saved JWT token from localStorage.
  const [token, setToken] = useState(() => {
    return localStorage.getItem("token") || null;
  });

  // Save or remove authentication data whenever it changes.
  useEffect(() => {
    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
    } else {
      localStorage.removeItem("user");
    }

    if (token) {
      localStorage.setItem("token", token);
    } else {
      localStorage.removeItem("token");
    }
  }, [user, token]);

  // Clear user and token during logout.
  const logout = () => {
    setUser(null);
    setToken(null);
  };

  // Automatically log out when the JWT expires.
  useEffect(() => {
    // No token means there is no active login session.
    if (!token) {
      return;
    }

    // Get the token's expiration time.
    const expiryTime = getTokenExpiry(token);

    // Log out if the token is invalid or already expired.
    if (!expiryTime || expiryTime <= Date.now()) {
      logout();
      return;
    }

    // Calculate how much time remains before the token expires.
    const remainingTime = expiryTime - Date.now();

    // Schedule logout when the remaining time is over.
    const timer = setTimeout(() => {
      logout();
    }, remainingTime);

    // Clear the timer if the token changes or the effect cleans up.
    return () => clearTimeout(timer);
  }, [token]);

  // Recheck token expiry when the user returns to the application.
  useEffect(() => {
    // Function to check whether the token has expired.
    const checkTokenExpiry = () => {
      if (!token) {
        return;
      }

      // Get the token's expiration time.
      const expiryTime = getTokenExpiry(token);

      // Log out if the token is invalid or expired.
      if (!expiryTime || expiryTime <= Date.now()) {
        logout();
      }
    };

    // Run the check when the browser window becomes active.
    window.addEventListener("focus", checkTokenExpiry);

    // Remove the event listener when the token changes
    // or when the component unmounts.
    return () => {
      window.removeEventListener("focus", checkTokenExpiry);
    };
  }, [token]);

  // Share authentication data and functions with other components.
  return (
    <AuthContext.Provider
      value={{ user, token, setUser, setToken, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Access authentication context from any component.
export const useAuth = () => {
  return useContext(AuthContext);
};