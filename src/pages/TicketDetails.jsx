import { useState, useEffect } from "react";
import { useParams } from "react-router";
import { getTicketById } from "../services/ticketService";
import { useAuth } from "../context/AuthContext";
import EditTicketModal from "../components/EditTicketModal";

function TicketDetails() {
  const { id } = useParams();
  const { token, user } = useAuth();

  const [ticket, setTicket] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);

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
              {new Date(ticket.updatedAt).toLocaleString("en-US", {
                month: "short",
                day: "2-digit",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>
          </div>

          {/* Edit button */}
          <div className="mt-2 flex justify-start">
            {(user?.role === "customer" || user?.role === "admin") && (
              <button
                onClick={() => setIsModalOpen(true)}
                className="flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
              >
                Edit Ticket
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex flex-col gap-6 lg:flex-row">
        {/* Left side */}
        <div className="flex-1 rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="mb-4 text-lg font-semibold text-slate-800">
            Description
          </h2>

          <p className="whitespace-pre-wrap leading-7 text-slate-600">
            {ticket.description}
          </p>
        </div>

        {/* Right side */}
        <div className="w-full rounded-xl border border-slate-200 bg-white p-6 lg:w-80">
          <h2 className="mb-5 text-lg font-semibold text-slate-800">
            Ticket Information
          </h2>

          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-500">Priority</span>
              <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-semibold capitalize text-red-700">
                {ticket.priority}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-500">Category</span>
              <span className="text-sm font-medium capitalize text-slate-800">
                {ticket.category}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-500">Created By</span>
              <span className="text-sm font-medium capitalize text-slate-800">
                {ticket.customer?.fname} {ticket.customer?.lname}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-500">Assigned To</span>

              <span className="text-sm font-medium capitalize text-slate-800">
                {ticket.assignedTo
                  ? `${ticket.assignedTo.fname} ${ticket.assignedTo.lname}`
                  : "No Agent"}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-500">Last Updated</span>
              <span className="text-sm font-medium capitalize text-slate-800">
                {new Date(ticket.updatedAt).toLocaleString("en-US", {
                  month: "short",
                  day: "2-digit",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </span>
            </div>
          </div>
        </div>
      </div>
      <EditTicketModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        ticket={ticket}
        user={user}
      />
    </div>
  );
}

export default TicketDetails;
