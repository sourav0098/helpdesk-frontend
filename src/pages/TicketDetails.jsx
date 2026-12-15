import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { useAuth } from "../context/AuthContext";
import { toast } from "sonner";
import { deleteTicket, getTicketById } from "../services/ticketService";
import TicketInfo from "../components/TicketInfo";
import EditTicketModal from "../components/EditTicketModal";
import ConfirmDeleteModal from "../components/ConfirmDeleteModal";
import CommentsSection from "../components/CommentsSection";

function TicketDetails() {
  const navigate = useNavigate();

  // Get the ticket ID from the URL and authentication data from context
  const { id } = useParams();
  const { token, user } = useAuth();

  // Store ticket data and track loading, errors and modal visibility
  const [ticket, setTicket] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  // Fetch ticket details whenever the ID or token changes
  useEffect(() => {
    const fetchTicket = async () => {
      try {
        setIsLoading(true);
        setError("");

        const { response, data } = await getTicketById(token, id);

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch ticket");
        }

        setTicket(data.ticket);
      } catch (error) {
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTicket();
  }, [token, id]);

  // Update local ticket state after a successful edit
  const handleTicketSave = (updatedTicket) => {
    setTicket((prev) => ({
      ...prev,
      subject: updatedTicket.subject,
      description: updatedTicket.description,
      status: updatedTicket.status,
      priority: updatedTicket.priority,
    }));

    toast.success("Ticket updated successfully!");
  };

  // Delete the current ticket and return to the tickets page
  const handleDelete = async () => {
    try {
      setIsDeleting(true);

      const { response, data } = await deleteTicket(token, id);

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete ticket");
      }

      setIsDeleteModalOpen(false);
      navigate("/tickets");
      toast.success("Ticket deleted successfully!");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsDeleting(false);
    }
  };

  // Handle loading, errors and missing tickets before rendering the page
  if (isLoading) {
    return <p className="text-slate-600">Loading ticket...</p>;
  }

  if (error) {
    return <p className="text-red-600">{error}</p>;
  }

  if (!ticket) {
    return <p className="text-slate-600">Ticket not found.</p>;
  }

  return (
    <div className="space-y-8">
      {/* Main Content */}
      <div className="flex flex-col gap-6 lg:flex-row">
        {/* Left Side: Ticket Details and Description */}
        <div className="flex-1 rounded-xl border border-slate-100 bg-white p-6 shadow-sm">
          {/* Ticket Header */}
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-slate-800">
                {ticket.subject}
              </h1>

              <p className="mt-2 text-sm text-slate-500">
                Ticket #{ticket._id}
              </p>
            </div>

            {/* Ticket Status */}
            <span
              className={`inline-flex min-w-24 shrink-0 items-center justify-center rounded-full px-3 py-1 text-sm font-medium capitalize ${
                ticket.status === "open"
                  ? "bg-blue-200 text-blue-800"
                  : ticket.status === "in-progress"
                    ? "bg-orange-200 text-orange-800"
                    : ticket.status === "resolved"
                      ? "bg-green-200 text-green-800"
                      : "bg-slate-200 text-slate-800"
              }`}
            >
              {ticket.status.replace("-", " ")}
            </span>
          </div>

          {/* Creation Date and Ticket Actions */}
          <div className=" flex flex-wrap items-center justify-between gap-3">
            {/* Creation Date */}
            <p className="text-sm text-slate-500">
              Created on:{" "}
              {new Date(ticket.createdAt).toLocaleString("en-IN", {
                day: "2-digit",
                month: "short",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>

            {/* Ticket Actions */}
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => setIsModalOpen(true)}
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 cursor-pointer"
              >
                Edit Ticket
              </button>

              {user?.role === "admin" && (
                <button
                  onClick={() => setIsDeleteModalOpen(true)}
                  disabled={isDeleting}
                  className="rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-100 disabled:opacity-50 cursor-pointer"
                >
                  {isDeleting ? "Deleting..." : "Delete Ticket"}
                </button>
              )}
            </div>
          </div>

          {/* Divider */}
          <div className="my-6 border-t border-slate-100" />

          {/* Ticket Description */}
          <h2 className="mb-4 text-lg font-semibold text-slate-800">
            Description
          </h2>

          <p className="whitespace-pre-wrap text-sm leading-7 text-slate-600">
            {ticket.description}
          </p>
        </div>

        {/* Right Side: Ticket Information and Assignment */}
        <TicketInfo ticket={ticket} user={user} />
      </div>

      {/* Comments Section */}
      <CommentsSection ticketId={id} />

      {/* Edit Ticket Modal */}
      <EditTicketModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        ticket={ticket}
        user={user}
        onSave={handleTicketSave}
      />

      {/* Confirm Delete Modal */}
      <ConfirmDeleteModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleDelete}
        isDeleting={isDeleting}
      />
    </div>
  );
}

export default TicketDetails;
