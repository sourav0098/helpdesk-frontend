import { useState, useEffect } from "react";
import Modal from "./Modal";
import { z } from "zod";

const editTicketSchema = z.object({
  subject: z.string().trim().min(1, "Subject is required"),
  description: z.string().trim().min(1, "Description is required"),
  status: z.enum(["open", "in-progress", "resolved", "closed"]),
  priority: z.enum(["low", "medium", "high", "urgent"]),
});

function EditTicketModal({ isOpen, onClose, ticket, user, onSave }) {
  const [formData, setFormData] = useState({
    subject: "",
    description: "",
    status: "",
    priority: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let updatedData = {};

    if (user.role === "customer") {
      updatedData = {
        subject: formData.subject,
        description: formData.description,
      };
    } else if (user.role === "agent") {
      updatedData = {
        status: formData.status,
        priority: formData.priority,
      };
    } else if (user.role === "admin") {
      updatedData = formData;
    }

    console.log(updatedData);
  };

  useEffect(() => {
    if (ticket) {
      setFormData({
        subject: ticket.subject,
        description: ticket.description,
        status: ticket.status,
        priority: ticket.priority,
      });
    }
  }, [ticket]);

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <h2 className="mb-6 text-xl font-bold">Edit Ticket</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Subject and Description: Customer and Admin */}
        {user?.role !== "agent" && (
          <>
            <div>
              <label className="mb-1 block text-sm font-medium">Subject</label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className="w-full rounded-md border border-gray-300 p-2"
              />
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
            </div>
          </>
        )}

        {/* Status and Priority: Agent and Admin */}
        {user?.role !== "customer" && (
          <>
            <div>
              <label className="mb-1 block text-sm font-medium">Status</label>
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
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">Priority</label>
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
            </div>
          </>
        )}

        <div className="flex justify-end gap-3 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-gray-300 px-4 py-2"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
          >
            Save Changes
          </button>
        </div>
      </form>
    </Modal>
  );
}

export default EditTicketModal;
