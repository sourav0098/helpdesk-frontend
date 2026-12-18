import { Navigate, Outlet } from "react-router";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute({ allowedRoles }) {
  const { user, token } = useAuth();

  // Redirect users who are not logged in
  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  // Redirect users whose role is not allowed
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/tickets" replace />;    
  }

  return <Outlet />;
}

export default ProtectedRoute;
