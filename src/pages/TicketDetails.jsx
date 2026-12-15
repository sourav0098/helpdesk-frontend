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
    <div className="space-y-6">
      {/* Page heading */}
      <div>
        <div className="mb-6">
          {/* Subject and status */}
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold">{ticket.subject}</h1>

            <span className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700 capitalize">
              {ticket.status.replace("-", " ")}
            </span>
          </div>

          {/* Ticket ID and creation date */}
          <div className="mt-2 flex items-center justify-between text-sm text-gray-500">
            <p>Ticket #{ticket._id}</p>
            <p>
              {new Date(ticket.createdAt).toLocaleString("en-US", {
                month: "short",
                day: "2-digit",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>
          </div>

          {/* All authenticated roles can access the edit option */}
          <div className="mt-2 flex justify-start">
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
              Edit Ticket
            </button>

            {/* Only admins can delete tickets */}
            {user?.role === "admin" && (
              <button
                onClick={() => setIsDeleteModalOpen(true)}
                disabled={isDeleting}
                className="rounded-md bg-red-600 ml-4 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-50"
              >
                {isDeleting ? "Deleting..." : "Delete Ticket"}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex flex-col gap-6 lg:flex-row">
        {/* Left side: ticket description */}
        <div className="flex-1 rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="mb-4 text-lg font-semibold text-slate-800">
            Description
          </h2>

          <p className="whitespace-pre-wrap leading-7 text-slate-600">
            {ticket.description}
          </p>
        </div>

        {/* Right side: ticket information and assignment */}
        <TicketInfo ticket={ticket} user={user} />
      </div>

      {/* Comments Section */}
      <CommentsSection ticketId={id} />

      {/* Edit ticket modal */}
      <EditTicketModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        ticket={ticket}
        user={user}
        onSave={handleTicketSave}
      />

      {/* Confirm deletion before removing the ticket */}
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
