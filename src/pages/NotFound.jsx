
import { useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";

function NotFound() {
  const navigate = useNavigate();
  const { user } = useAuth();

  // Send the user to an appropriate page based on their role.
  const handleGoBack = () => {
    if (!user) {
      navigate("/login");
    } else if (user.role === "admin") {
      navigate("/dashboard");
    } else {
      navigate("/tickets");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <div className="text-center">
        <h1 className="text-8xl font-bold text-slate-800">
          404
        </h1>

        <h2 className="mt-4 text-2xl font-semibold text-slate-800">
          Page Not Found
        </h2>

        <p className="mt-3 text-sm text-slate-500">
          Sorry, the page you are looking for doesn't exist
          or may have been moved.
        </p>

        <button
          onClick={handleGoBack}
          className="mt-6 rounded-lg bg-slate-800 px-6 py-3 text-sm font-medium text-white hover:bg-slate-700 transition"
        >
          Go Back
        </button>
      </div>
    </div>
  );
}

export default NotFound;
