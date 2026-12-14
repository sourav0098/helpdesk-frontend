
import { Navigate, Outlet } from "react-router";
import { useAuth } from "../context/AuthContext";

// Protect routes from unauthenticated users
function ProtectedRoute() {
  // Get authentication token
  const { token } = useAuth();

  // Redirect to login if no token exists
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // Render the requested page if authenticated
  return <Outlet />;
}

export default ProtectedRoute;