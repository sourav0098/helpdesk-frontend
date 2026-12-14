import { useState } from "react";
import { Link } from "react-router";
import { z } from "zod";
import { loginUser } from "../services/authService";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router";

const loginSchema = z.object({
  // Email must have a valid format
  email: z.email("Please enter a valid email"),

  // Password cannot be empty
  password: z.string().min(1, "Password is required"),
});

function Login() {
  // Store validation errors
  const [errors, setErrors] = useState({});

  // Store errors received from backend
  const [apiError, setApiError] = useState("");

  // Store successful login message
  const [successMessage, setSuccessMessage] = useState("");

  // Track whether login request is in progress
  const [isLoading, setIsLoading] = useState(false);

  // Access authentication context
  const { setUser, setToken } = useAuth();

  // Navigate between pages
  const navigate = useNavigate();

  // Store login form input values
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setApiError("");
    setSuccessMessage("");

    // Prevent multiple login submissions
    if (isLoading) {
      return;
    }

    const result = loginSchema.safeParse(formData);

    // if validation fails
    if (!result.success) {
      //  Convert errors into field-based messages
      const fieldErrors = z.flattenError(result.error).fieldErrors;

      // Store validation errors
      setErrors(fieldErrors);

      return;
    }

    // Clear previous validation errors
    setErrors({});

    // Start loading
    setIsLoading(true);

    // Prepare login data for backend
    const payload = {
      email: formData.email,
      password: formData.password,
    };

    try {
      // Send login request to backend
      const { response, data } = await loginUser(payload);

      // Check whether the backend returned an error
      if (!response.ok) {
        setApiError(data.message || "Login failed. Please try again.");
        setFormData({
          email: "",
          password: "",
        });
        return;
      }

      // Login successful
      setSuccessMessage("Login successful!");

      // Store user and token in global state
      setUser(data.user);
      setToken(data.token);

      navigate("/");

      // Reset form fields
      setFormData({
        email: "",
        password: "",
      });
    } catch (error) {
      setApiError("Unable to connect to the server. Please try again.");
    } finally {
      // Stop loading after request completes
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
      <div className="bg-white w-full max-w-md p-8 rounded-xl shadow-sm">
        {/* Heading */}
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-800">Welcome Back</h1>

          <p className="text-slate-500 text-sm mt-2">
            Login to your HelpDesk account
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="mt-8">
          {/* Display backend error message */}
          {apiError && <p className="text-red-500 text-sm mb-4">{apiError}</p>}

          {/* Display login success message */}
          {successMessage && (
            <p className="text-green-600 text-sm mb-4">{successMessage}</p>
          )}
          {/* Email */}
          <div className="mb-5">
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              autoComplete="email"
              placeholder="you@example.com"
              className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
            {/* Display email validation error */}
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email[0]}</p>
            )}
          </div>
          {/* Password */}
          <div className="mb-5">
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Password
            </label>

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              autoComplete="current-password"
              placeholder="Enter your password"
              className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
            {/* Display password validation error */}
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">{errors.password[0]}</p>
            )}
          </div>
          {/* Remember Me */}
          <div className="flex items-center justify-between mb-6">
            <label className="flex items-center gap-2 text-sm text-slate-600">
              <input type="checkbox" className="accent-blue-600" />
              Remember me
            </label>

            <button
              type="button"
              className="text-sm text-blue-600 hover:text-blue-700"
            >
              Forgot password?
            </button>
          </div>
          {/* Login */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed text-white font-medium py-3 rounded-lg transition"
          >
            {isLoading ? "Logging in..." : "Login"}
          </button>
        </form>

        {/* Register Link */}
        <p className="text-sm text-center text-slate-500 mt-6">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-blue-600 font-medium hover:text-blue-700"
          >
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
