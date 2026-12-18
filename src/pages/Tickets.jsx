
import { Link } from "react-router";
import { useEffect, useState } from "react";
import { getTickets } from "../services/ticketService";
import { useAuth } from "../context/AuthContext";
import { TICKET_CONFIG } from "../config/ticketConfig";

function Tickets() {
  const { token, user } = useAuth();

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

  const limit = TICKET_CONFIG.ITEMS_PER_PAGE;

  const statusStyles = {
    open: "bg-blue-200 text-blue-800",
    "in-progress": "bg-orange-200 text-orange-800",
    resolved: "bg-green-200 text-green-800",
    closed: "bg-slate-200 text-slate-800",
  };

  const priorityStyles = {
    low: "bg-green-200 text-green-800",
    medium: "bg-yellow-200 text-yellow-800",
    high: "bg-orange-200 text-orange-800",
    urgent: "bg-red-200 text-red-800",
  };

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

  // Search within the tickets currently loaded from the backend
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

  if (isLoading) {
    return <p className="text-slate-500">Loading tickets...</p>;
  }

  if (error) {
    return <p className="text-red-600">{error}</p>;
  }

  return (
    <div className="w-full min-w-0">
      {/* Page Heading */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-800 sm:text-2xl">
            All Tickets
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Manage and track all your support tickets.
          </p>

          <p className="mt-3 text-sm text-slate-500">
            Showing {filteredTickets.length} tickets out of {totalTickets} tickets
          </p>
        </div>

        {["admin", "customer"].includes(user?.role) && (
          <Link
            to="/create-ticket"
            className="self-start rounded-lg bg-blue-600 px-5 py-3 text-center text-sm font-medium text-white hover:bg-blue-700"
          >
            Create Ticket
          </Link>
        )}
      </div>

      {/* Search and Filters */}
      <div className="mt-6 rounded-xl border border-slate-100 bg-white p-4 shadow-sm sm:mt-8 sm:p-6">
        <div className="flex flex-col gap-3 md:flex-row">
          <input
            type="text"
            placeholder="Search tickets..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full min-w-0 flex-1 rounded-lg border border-slate-200 px-4 py-3 text-sm text-slate-600 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />

          <select
            value={statusFilter}
            onChange={handleStatusChange}
            className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm text-slate-600 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 md:w-auto"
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
            className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm text-slate-600 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 md:w-auto"
          >
            <option value="">All Priorities</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="urgent">Urgent</option>
          </select>
        </div>
      </div>

      {/* Tickets Table */}
      <div className="mt-6 overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm sm:mt-8">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left whitespace-nowrap">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-4 font-semibold sm:px-6">Ticket ID</th>
                <th className="px-4 py-4 font-semibold sm:px-6">Subject</th>
                <th className="px-4 py-4 font-semibold sm:px-6">Category</th>
                <th className="px-4 py-4 font-semibold sm:px-6">Status</th>
                <th className="px-4 py-4 font-semibold sm:px-6">Priority</th>
                <th className="px-4 py-4 font-semibold sm:px-6">Created</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredTickets.length > 0 ? (
                filteredTickets.map((ticket) => (
                  <tr key={ticket._id} className="hover:bg-slate-50">
                    <td className="whitespace-nowrap px-4 py-4 text-sm text-slate-600 sm:px-6">
                      {ticket._id}
                    </td>

                    <td className="whitespace-nowrap px-4 py-4 text-sm font-medium sm:px-6">
                      <Link
                        to={`/tickets/${ticket._id}`}
                        className="text-blue-600 hover:text-blue-700 hover:underline"
                      >
                        {ticket.subject}
                      </Link>
                    </td>

                    <td className="whitespace-nowrap px-4 py-4 text-sm capitalize text-slate-600 sm:px-6">
                      {ticket.category}
                    </td>

                    <td className="whitespace-nowrap px-4 py-4 sm:px-6">
                      <span
                        className={`inline-flex min-w-24 items-center justify-center rounded-full px-3 py-1 text-xs font-medium capitalize ${
                          statusStyles[ticket.status] ||
                          "bg-slate-200 text-slate-800"
                        }`}
                      >
                        {ticket.status.replace("-", " ")}
                      </span>
                    </td>

                    <td className="whitespace-nowrap px-4 py-4 sm:px-6">
                      <span
                        className={`inline-flex min-w-24 items-center justify-center rounded-full px-3 py-1 text-xs font-medium capitalize ${
                          priorityStyles[ticket.priority] ||
                          "bg-slate-200 text-slate-800"
                        }`}
                      >
                        {ticket.priority}
                      </span>
                    </td>

                    <td className="whitespace-nowrap px-4 py-4 text-sm text-slate-600 sm:px-6">
                      {new Date(ticket.createdAt).toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="6"
                    className="px-6 py-8 text-center text-sm text-slate-500"
                  >
                    No tickets found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      <div className="mt-6 flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-sm text-slate-500">
          Page {currentPage} of {totalPages}
        </p>

        <div className="flex items-center gap-2">
          <button
            onClick={handlePrevious}
            disabled={currentPage === 1}
            className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Previous
          </button>

          <span className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white">
            {currentPage}
          </span>

          <button
            onClick={handleNext}
            disabled={currentPage === totalPages}
            className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

export default Tickets;
