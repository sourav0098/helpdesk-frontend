import { useState, useEffect } from "react";
import Modal from "./Modal";
import { z } from "zod";
import { updateTicket } from "../services/ticketService";
import { useAuth } from "../context/AuthContext";

// Each role gets a schema containing only the fields it can update.
// Zod also removes fields that aren't part of the selected schema.
const editTicketSchema = (role) => {
  const schemas = {
    customer: z.object({
      subject: z.string().trim().min(1, "Subject is required"),
      description: z.string().trim().min(1, "Description is required"),
    }),

    agent: z.object({
      status: z.enum(["open", "in-progress", "resolved", "closed"]),
      priority: z.enum(["low", "medium", "high", "urgent"]),
    }),

    admin: z.object({
      subject: z.string().trim().min(1, "Subject is required"),
      description: z.string().trim().min(1, "Description is required"),
      status: z.enum(["open", "in-progress", "resolved", "closed"]),
      priority: z.enum(["low", "medium", "high", "urgent"]),
    }),
  };

  return schemas[role];
};

function EditTicketModal({ isOpen, onClose, ticket, user, onSave }) {
  const { token } = useAuth();

  const [errors, setErrors] = useState({});
  const [isUpdating, setIsUpdating] = useState(false);
  const [apiError, setApiError] = useState("");

  const [formData, setFormData] = useState({
    subject: "",
    description: "",
    status: "",
    priority: "",
  });

  // Populate the form whenever the modal opens with a ticket.
  // Also clear previous errors from an earlier editing attempt.
  useEffect(() => {
    if (isOpen && ticket) {
      setFormData({
        subject: ticket.subject,
        description: ticket.description,
        status: ticket.status,
        priority: ticket.priority,
      });

      setErrors({});
      setApiError("");
    }
  }, [isOpen, ticket]);

  // Update the field matching the input's name.
  // The spread operator preserves the other form values.
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Remove the old validation error when the user edits that field.
    setErrors((prev) => ({
      ...prev,
      [name]: undefined,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Select the validation schema based on the user's role.
    const schema = editTicketSchema(user?.role);

    if (!schema) {
      setApiError("You do not have permission to edit this ticket.");
      return;
    }

    // Validate the form and retrieve the cleaned data.
    const result = schema.safeParse(formData);

    if (!result.success) {
      setErrors(z.flattenError(result.error).fieldErrors);
      return;
    }

    setErrors({});

    try {
      setIsUpdating(true);
      setApiError("");

      // The parsed data contains only permitted fields for this role.
      // It also contains trimmed subject and description values.
      const { response, data } = await updateTicket(
        token,
        ticket._id,
        result.data
      );

      if (!response.ok) {
        throw new Error(data.message || "Failed to update ticket");
      }

      // Send the updated ticket back to the details page.
      onSave(data.ticket);
      onClose();
    } catch (error) {
      setApiError(error.message || "Something went wrong");
    } finally {
      setIsUpdating(false);
    }
  };

  if (!user) {
    return null;
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <h2 className="mb-6 text-xl font-bold">Edit Ticket</h2>

      {apiError && (
        <p className="mb-3 text-sm text-red-500">{apiError}</p>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Customers and admins can edit subject and description. */}
        {(user.role === "customer" || user.role === "admin") && (
          <>
            <div>
              <label className="mb-1 block text-sm font-medium">
                Subject
              </label>

              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className="w-full rounded-md border border-gray-300 p-2"
              />

              {errors.subject && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.subject[0]}
                </p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">
                Description
              </label>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={4}
                className="w-full rounded-md border border-gray-300 p-2"
              />

              {errors.description && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.description[0]}
                </p>
              )}
            </div>
          </>
        )}

        {/* Agents and admins can edit status and priority. */}
        {(user.role === "agent" || user.role === "admin") && (
          <>
            <div>
              <label className="mb-1 block text-sm font-medium">
                Status
              </label>

              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full rounded-md border border-gray-300 p-2"
              >
                <option value="open">Open</option>
                <option value="in-progress">In Progress</option>
                <option value="resolved">Resolved</option>
                <option value="closed">Closed</option>
              </select>

              {errors.status && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.status[0]}
                </p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">
                Priority
              </label>

              <select
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                className="w-full rounded-md border border-gray-300 p-2"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
              </select>

              {errors.priority && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.priority[0]}
                </p>
              )}
            </div>
          </>
        )}

        <div className="flex justify-end gap-3 pt-4">
          <button
            type="button"
            onClick={onClose}
            disabled={isUpdating}
            className="rounded-md border border-gray-300 px-4 py-2 cursor-pointer"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={isUpdating}
            className="rounded-md bg-blue-600 px-4 py-2 cursor-pointer text-white disabled:opacity-50"
          >
            {isUpdating ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </Modal>
  );
}

export default EditTicketModal;