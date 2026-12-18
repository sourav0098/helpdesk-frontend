
import { useState } from "react";
import { z } from "zod";
import { useAuth } from "../context/AuthContext";
import { createTicket } from "../services/ticketService";
import { toast } from "sonner";

// Schema to validate input fields
const createTicketSchema = z.object({
  subject: z.string().trim().min(1, "Subject is required"),
  category: z.enum(["technical", "billing", "account", "other"], {
    error: "Please select a category",
  }),
  priority: z.enum(["low", "medium", "high", "urgent"], {
    error: "Please select a priority",
  }),
  description: z.string().trim().min(1, "Description is required"),
});

function CreateTicket() {
  const { token } = useAuth();

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [apiError, setApiError] = useState("");

  const [formData, setFormData] = useState({
    subject: "",
    category: "",
    priority: "",
    description: "",
  });

  // Update the corresponding field whenever the user enters a value
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    // Clear the validation error for the field being corrected
    setErrors({
      ...errors,
      [name]: undefined,
    });

    setApiError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate form data before making the API request
    const result = createTicketSchema.safeParse(formData);

    if (!result.success) {
      setErrors(z.flattenError(result.error).fieldErrors);
      return;
    }

    try {
      setIsSubmitting(true);
      setApiError("");
      setErrors({});

      // Send the validated ticket data to the backend
      const { response, data } = await createTicket(token, result.data);

      if (!response.ok) {
        throw new Error(data.message || "Failed to create ticket");
      }

      toast.success("Ticket created successfully!");

      // Reset the form after successful ticket creation
      setFormData({
        subject: "",
        category: "",
        priority: "",
        description: "",
      });
    } catch (error) {
      setApiError(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputStyles =
    "w-full rounded-lg border border-slate-200 px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-50";

  return (
    <div className="w-full min-w-0">
      <h1 className="text-xl font-bold text-slate-800 sm:text-2xl">
        Create Ticket
      </h1>

      <p className="mt-2 text-sm text-slate-500">
        Submit a new support request.
      </p>

      <div className="mt-6 w-full max-w-2xl rounded-xl border border-slate-100 bg-white p-4 shadow-sm sm:mt-8 sm:p-6">
        {/* Backend Error */}
        {apiError && (
          <p className="mb-5 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
            {apiError}
          </p>
        )}

        <form onSubmit={handleSubmit}>
          {/* Ticket Subject */}
          <div className="mb-5">
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Subject
            </label>

            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Enter subject"
              disabled={isSubmitting}
              className={inputStyles}
            />

            {errors.subject && (
              <p className="mt-1 text-sm text-red-600">
                {errors.subject[0]}
              </p>
            )}
          </div>

          {/* Category */}
          <div className="mb-5">
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Category
            </label>

            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              disabled={isSubmitting}
              className={inputStyles}
            >
              <option value="">Select a category</option>
              <option value="technical">Technical Issue</option>
              <option value="billing">Billing</option>
              <option value="account">Account Issue</option>
              <option value="other">Other</option>
            </select>

            {errors.category && (
              <p className="mt-1 text-sm text-red-600">
                {errors.category[0]}
              </p>
            )}
          </div>

          {/* Priority */}
          <div className="mb-5">
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Priority
            </label>

            <select
              name="priority"
              value={formData.priority}
              onChange={handleChange}
              disabled={isSubmitting}
              className={inputStyles}
            >
              <option value="">Select priority</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="urgent">Urgent</option>
            </select>

            {errors.priority && (
              <p className="mt-1 text-sm text-red-600">
                {errors.priority[0]}
              </p>
            )}
          </div>

          {/* Description */}
          <div className="mb-6">
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Description
            </label>

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="5"
              placeholder="Describe your issue in detail..."
              disabled={isSubmitting}
              className={`${inputStyles} resize-none`}
            />

            {errors.description && (
              <p className="mt-1 text-sm text-red-600">
                {errors.description[0]}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full cursor-pointer rounded-lg bg-blue-600 px-6 py-3 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto sm:py-2.5"
            >
              {isSubmitting ? "Submitting..." : "Submit Ticket"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateTicket;
