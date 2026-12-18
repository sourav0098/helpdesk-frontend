
import { useState } from "react";
import { z } from "zod";
import { useAuth } from "../context/AuthContext";
import { createAgent } from "../services/userService";
import { toast } from "sonner";

// Validation rules for creating an agent
const addAgentSchema = z.object({
  fname: z.string().trim().min(1, "First name is required"),
  lname: z.string().trim().min(1, "Last name is required"),
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .pipe(z.email("Please enter a valid email address")),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Password must contain an uppercase letter")
    .regex(/[a-z]/, "Password must contain a lowercase letter")
    .regex(/[0-9]/, "Password must contain a number")
    .regex(/[^A-Za-z0-9]/, "Password must contain a special character"),
});

function AddAgentModal({ isOpen, onClose, onAgentCreated }) {
  const { token } = useAuth();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [apiError, setApiError] = useState("");

  const [formData, setFormData] = useState({
    fname: "",
    lname: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  if (!isOpen) {
    return null;
  }

  const inputStyles =
    "w-full min-w-0 rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:px-4 sm:py-3";

  // Update the input value when the user types
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Validate the form and create the agent account
  const handleSubmit = async (e) => {
    e.preventDefault();

    const result = addAgentSchema.safeParse(formData);

    if (!result.success) {
      setErrors(z.flattenError(result.error).fieldErrors);
      return;
    }

    try {
      setIsSubmitting(true);
      setErrors({});
      setApiError("");

      const { response, data } = await createAgent(token, result.data);

      if (!response.ok) {
        throw new Error(data.message || "Failed to create agent");
      }

      toast.success("Agent created successfully");

      // Reset the form after successful creation
      setFormData({
        fname: "",
        lname: "",
        email: "",
        password: "",
      });

      onAgentCreated();
      onClose();
    } catch (error) {
      setApiError(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-900/50 p-3 sm:p-6">
      <div className="my-auto max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white p-4 shadow-xl sm:p-6">
        {/* Modal Header */}
        <div className="mb-5 flex items-start justify-between gap-3 sm:mb-6">
          <div className="min-w-0">
            <h2 className="text-xl font-semibold text-slate-800">
              Add New Agent
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Create an account for a new support agent.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            aria-label="Close modal"
            className="shrink-0 cursor-pointer rounded-lg px-2 py-1 text-xl text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            &times;
          </button>
        </div>

        {apiError && (
          <p className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600 break-words">
            {apiError}
          </p>
        )}

        {/* Agent Form */}
        <form onSubmit={handleSubmit}>
          <div className="space-y-4">
            {/* First and Last Name */}
            <div className="flex flex-col gap-4 sm:flex-row">
              <div className="min-w-0 flex-1">
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  First Name
                </label>

                <input
                  type="text"
                  name="fname"
                  value={formData.fname}
                  onChange={handleChange}
                  placeholder="Enter first name"
                  className={inputStyles}
                />

                {errors.fname && (
                  <p className="mt-1 text-xs text-red-600">
                    {errors.fname[0]}
                  </p>
                )}
              </div>

              <div className="min-w-0 flex-1">
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Last Name
                </label>

                <input
                  type="text"
                  name="lname"
                  value={formData.lname}
                  onChange={handleChange}
                  placeholder="Enter last name"
                  className={inputStyles}
                />

                {errors.lname && (
                  <p className="mt-1 text-xs text-red-600">
                    {errors.lname[0]}
                  </p>
                )}
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter email address"
                className={inputStyles}
              />

              {errors.email && (
                <p className="mt-1 text-xs text-red-600">
                  {errors.email[0]}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Password
              </label>

              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Create a password"
                className={inputStyles}
              />

              {errors.password && (
                <p className="mt-1 text-xs text-red-600">
                  {errors.password[0]}
                </p>
              )}
            </div>
          </div>

          {/* Modal Actions */}
          <div className="mt-6 flex flex-col-reverse gap-2 border-t border-slate-100 pt-4 sm:mt-8 sm:flex-row sm:justify-end sm:gap-3">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="w-full cursor-pointer rounded-lg border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full cursor-pointer rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
            >
              {isSubmitting ? "Creating..." : "Create Agent"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddAgentModal;
