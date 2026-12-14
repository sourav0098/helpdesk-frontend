import { Link } from "react-router";
import { useState } from "react";
import { z } from "zod";
import { registerUser } from "../services/authService";

// Define validation rules for registration form
const registerSchema = z
  .object({
    // First name is required
    fname: z.string().min(1, "First name is required"),

    // Last name is required
    lname: z.string().min(1, "Last name is required"),

    // Email must have a valid email format
    email: z.email("Please enter a valid email"),

    // Password validation rules
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/, "At least one uppercase letter required")
      .regex(/[a-z]/, "At least one lowercase letter required")
      .regex(/[0-9]/, "At least one number required")
      .regex(/[^A-Za-z0-9]/, "At least one special character required"),

    // Confirm password cannot be empty
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })

  // Compare password and confirm password
  // Attach the error to the confirmPassword field
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

function Register() {
  // Store validation errors for individual form fields
  const [errors, setErrors] = useState({});

  // Store errors from backened API
  const [apiError, setApiError] = useState("");

  // Stores the success message after registration
  const [successMessage, setSuccessMessage] = useState("");

  // Tracks whether registration request is in progress
  const [isLoading, setIsLoading] = useState(false);

  // Store all registration form input values
  const [formData, setFormData] = useState({
    fname: "",
    lname: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  // Handle changes in all input fields
  const handleChange = (e) => {
    // Dynamically update the field using its name attribute
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle registration form submission
  const handleSubmit = async (e) => {
    // Prevent browser's default form submission and page refresh
    e.preventDefault();

    // Prevent multiple submissions
    if (isLoading) {
      return;
    }

    setApiError("");
    setSuccessMessage("");

    // Validate form data using the Zod schema
    const result = registerSchema.safeParse(formData);

    // If validation fails
    if (!result.success) {
      // Convert Zod errors into field-based error messages
      const fieldErrors = z.flattenError(result.error).fieldErrors;

      // Store errors in React state
      setErrors(fieldErrors);

      // Stop execution if validation fails
      return;
    }

    // Clear previous errors if validation succeeds
    setErrors({});

    // Start loading
    setIsLoading(true);

    // Prepare data for backend
    const payload = {
      fname: formData.fname,
      lname: formData.lname,
      email: formData.email,
      password: formData.password,
    };

    try {
      // Send registration request
      const { response, data } = await registerUser(payload);

      // Check whether registration failed
      if (!response.ok) {
        setApiError(data.message || "Registration failed. Please try again.");
        return;
      }

      // Registration successful
      setSuccessMessage("Account created successfully!");

      // Reset form fields
      setFormData({
        fname: "",
        lname: "",
        email: "",
        password: "",
        confirmPassword: "",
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
        {/* Registration page heading */}
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-800">Create Account</h1>

          <p className="text-slate-500 text-sm mt-2">
            Sign up for your HelpDesk account
          </p>
        </div>

        {/* Registration form */}
        <form onSubmit={handleSubmit} className="mt-8">
          {/* Display backend error message */}
          {apiError && (
            <div className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3">
              <p className="text-sm font-medium text-red-700">{apiError}</p>
            </div>
          )}

          {/* Display registration success message */}
          {successMessage && (
            <div className="mb-5 rounded-lg border border-green-200 bg-green-50 px-4 py-3">
              <p className="text-sm font-medium text-green-700">
                {successMessage}
              </p>
            </div>
          )}

          {/* First Name Field */}
          <div className="mb-5">
            <label className="block text-sm font-medium text-slate-700 mb-2">
              First Name
            </label>

            <input
              type="text"
              name="fname"
              value={formData.fname}
              onChange={handleChange}
              placeholder="Enter your first name"
              className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />

            {/* Display first name validation error */}
            {errors.fname && (
              <p className="text-red-500 text-sm mt-1">{errors.fname[0]}</p>
            )}
          </div>

          {/* Last Name Field */}
          <div className="mb-5">
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Last Name
            </label>

            <input
              type="text"
              name="lname"
              value={formData.lname}
              onChange={handleChange}
              placeholder="Enter your last name"
              className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />

            {/* Display last name validation error */}
            {errors.lname && (
              <p className="text-red-500 text-sm mt-1">{errors.lname[0]}</p>
            )}
          </div>

          {/* Email Field */}
          <div className="mb-5">
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />

            {/* Display email validation error */}
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email[0]}</p>
            )}
          </div>

          {/* Password Field */}
          <div className="mb-5">
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Password
            </label>

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Create a password"
              className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />

            {/* Display all password validation errors */}
            {errors.password &&
              errors.password.map((error, index) => {
                return (
                  <p key={index} className="text-red-500 text-sm mt-1">
                    {error}
                  </p>
                );
              })}
          </div>

          {/* Confirm Password Field */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Confirm Password
            </label>

            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm your password"
              className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />

            {/* Display confirm password validation error */}
            {errors.confirmPassword && (
              <p className="text-red-500 text-sm mt-1">
                {errors.confirmPassword[0]}
              </p>
            )}
          </div>

          {/* Submit Registration Form */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed text-white font-medium py-3 rounded-lg transition"
          >
            {isLoading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        {/* Link to existing user login page */}
        <p className="text-sm text-center text-slate-500 mt-6">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-blue-600 font-medium cursor-pointer"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
