import { Link } from "react-router";
import { useEffect, useState } from "react";
import { getTickets } from "../services/ticketService";
import { useAuth } from "../context/AuthContext";
import { TICKET_CONFIG } from "../config/ticketConfig";

function Tickets() {
  const { token } = useAuth();

  const [tickets, setTickets] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  // Store the selected filters
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("");

  // Keep track of the current page and total records
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalTickets, setTotalTickets] = useState(0);

  // Limit of tickets on each page
  const limit = TICKET_CONFIG.ITEMS_PER_PAGE;

  // Fetch tickets whenever the page or server-side filters change
  useEffect(() => {
    const fetchTickets = async () => {
      try {
        setIsLoading(true);
        setError("");

        const { response, data } = await getTickets(
          token,
          currentPage,
          limit,
          statusFilter,
          priorityFilter,
        );

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch tickets");
        }

        setTickets(data.tickets);
        setTotalPages(data.totalPages);
        setTotalTickets(data.totalTickets);
      } catch (error) {
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTickets();
  }, [token, currentPage, statusFilter, priorityFilter]);

  // Reset to page one when a filter changes
  const handleStatusChange = (e) => {
    setStatusFilter(e.target.value);
    setCurrentPage(1);
  };

  const handlePriorityChange = (e) => {
    setPriorityFilter(e.target.value);
    setCurrentPage(1);
  };

  // Search within the tickets currently loaded from the backend based on subject, category and ticket id
  const filteredTickets = tickets.filter((ticket) => {
    const searchText = search.toLowerCase();

    return (
      ticket.subject.toLowerCase().includes(searchText) ||
      ticket.category.toLowerCase().includes(searchText) ||
      ticket._id.toLowerCase().includes(searchText)
    );
  });

  // Move to the previous or next page
  const handlePrevious = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  // Loading state
  if (isLoading) {
    return <p className="text-slate-500">Loading tickets...</p>;
  }

  // Error state
  if (error) {
    return <p className="text-red-600">{error}</p>;
  }

  return (
    <div>
      {/* Page heading */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">All Tickets</h1>

          <p className="text-slate-500 mt-2">
            Manage and track all your support tickets.
          </p>

          <p className="text-slate-500 mt-2">
            Showing {filteredTickets.length} tickets out of {totalTickets}{" "}
            tickets
          </p>
        </div>

        <Link
          to="/create-ticket"
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg font-medium text-center"
        >
          Create Ticket
        </Link>
      </div>

      {/* Search and filters */}
      <div className="bg-white p-5 rounded-xl shadow-sm mt-8 flex flex-col md:flex-row gap-4">
        <input
          type="text"
          placeholder="Search tickets..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border border-slate-200 rounded-lg px-4 py-2 flex-1 outline-none focus:border-blue-500"
        />

        <select
          value={statusFilter}
          onChange={handleStatusChange}
          className="border border-slate-300 rounded-lg px-4 py-2 outline-none focus:border-blue-500"
        >
          <option value="">All Statuses</option>
          <option value="open">Open</option>
          <option value="in-progress">In Progress</option>
          <option value="resolved">Resolved</option>
          <option value="closed">Closed</option>
        </select>

        <select
          value={priorityFilter}
          onChange={handlePriorityChange}
          className="border border-slate-300 rounded-lg px-4 py-2 outline-none focus:border-blue-500"
        >
          <option value="">All Priorities</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
          <option value="urgent">Urgent</option>
        </select>
      </div>

      {/* Ticket table */}
      <div className="bg-white rounded-xl shadow-sm mt-6 overflow-x-auto">
        <table className="w-full text-left whitespace-nowrap">
          <thead className="bg-slate-50 text-slate-500 text-sm">
            <tr>
              <th className="p-4 font-medium">Ticket ID</th>
              <th className="p-4 font-medium">Subject</th>
              <th className="p-4 font-medium">Category</th>
              <th className="p-4 font-medium">Status</th>
              <th className="p-4 font-medium">Priority</th>
              <th className="p-4 font-medium">Created</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100 text-sm">
            {filteredTickets.length > 0 ? (
              filteredTickets.map((ticket) => {
                return (
                  <tr key={ticket._id} className="hover:bg-slate-50">
                    <td className="p-4 text-slate-500">{ticket._id}</td>

                    {/* Link to ticket detail page */}
                    <td className="p-4 ">
                      <Link
                        to={`/tickets/${ticket._id}`}
                        className="font-medium text-blue-600 hover:underline"
                      >
                        {ticket.subject}
                      </Link>
                    </td>

                    <td className="p-4 text-slate-600 capitalize">
                      {ticket.category}
                    </td>

                    {/* Show status with a different color */}
                    <td className="p-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          ticket.status === "closed"
                            ? "bg-slate-100 text-slate-700"
                            : ticket.status === "resolved"
                              ? "bg-green-100 text-green-700"
                              : ticket.status === "in-progress"
                                ? "bg-orange-100 text-orange-700"
                                : "bg-blue-100 text-blue-700"
                        }`}
                      >
                        {ticket.status
                          .split("-")
                          .map(
                            (word) =>
                              word.charAt(0).toUpperCase() + word.slice(1),
                          )
                          .join(" ")}
                      </span>
                    </td>

                    {/* Show priority with a different color */}
                    <td className="p-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${
                          ticket.priority === "urgent"
                            ? "bg-purple-100 text-purple-700"
                            : ticket.priority === "high"
                              ? "bg-red-100 text-red-700"
                              : ticket.priority === "medium"
                                ? "bg-yellow-100 text-yellow-700"
                                : "bg-green-100 text-green-700"
                        }`}
                      >
                        {ticket.priority}
                      </span>
                    </td>

                    <td className="p-4 text-slate-500">
                      {new Date(ticket.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "2-digit",
                        year: "numeric",
                      })}
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="6" className="p-10 text-center text-slate-500">
                  No tickets found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination controls */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-6">
        <p className="text-sm text-slate-500">
          Page {currentPage} of {totalPages}
        </p>

        <div className="flex items-center gap-2">
          <button
            onClick={handlePrevious}
            disabled={currentPage === 1}
            className="px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Previous
          </button>

          <span className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium">
            {currentPage}
          </span>

          <button
            onClick={handleNext}
            disabled={currentPage === totalPages}
            className="px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

export default Tickets;
