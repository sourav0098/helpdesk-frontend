
import { useState, useEffect } from "react";
import Modal from "./Modal";
import { z } from "zod";
import { updateTicket } from "../services/ticketService";
import { useAuth } from "../context/AuthContext";

// Each role gets a schema containing only the fields it can update.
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

    const schema = editTicketSchema(user?.role);

    if (!schema) {
      setApiError("You do not have permission to edit this ticket.");
      return;
    }

    const result = schema.safeParse(formData);

    if (!result.success) {
      setErrors(z.flattenError(result.error).fieldErrors);
      return;
    }

    setErrors({});

    try {
      setIsUpdating(true);
      setApiError("");

      const { response, data } = await updateTicket(
        token,
        ticket._id,
        result.data,
      );

      if (!response.ok) {
        throw new Error(data.message || "Failed to update ticket");
      }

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
      <div className="w-full min-w-0">
        <h2 className="mb-5 text-xl font-bold text-slate-800 sm:mb-6">
          Edit Ticket
        </h2>

        {apiError && (
          <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-600 break-words">
            {apiError}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Customers and admins can edit subject and description. */}
          {(user.role === "customer" || user.role === "admin") && (
            <>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Subject
                </label>

                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full min-w-0 rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />

                {errors.subject && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.subject[0]}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Description
                </label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={4}
                  className="w-full min-w-0 resize-y rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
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
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Status
                </label>

                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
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
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Priority
                </label>

                <select
                  name="priority"
                  value={formData.priority}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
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

          {/* Actions */}
          <div className="flex flex-col-reverse gap-2 border-t border-slate-100 pt-4 sm:flex-row sm:justify-end sm:gap-3">
            <button
              type="button"
              onClick={onClose}
              disabled={isUpdating}
              className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isUpdating}
              className="w-full rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
            >
              {isUpdating ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </Modal>
  );
}

export default EditTicketModal;
