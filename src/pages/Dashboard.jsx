
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { getDashboardStats } from "../services/dashboardService";
import { useNavigate } from "react-router";

function Dashboard() {
  const { token } = useAuth();
  const navigate = useNavigate();

  const [dashboardData, setDashboardData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch dashboard data when the authentication token changes
  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        setIsLoading(true);
        setError("");

        const { response, data } = await getDashboardStats(token);

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch dashboard data");
        }

        setDashboardData(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDashboard();
  }, [token]);

  // Set badge colours based on ticket status
  const statusStyles = {
    open: "bg-blue-200 text-blue-800",
    "in-progress": "bg-orange-200 text-orange-800",
    resolved: "bg-green-200 text-green-800",
    closed: "bg-slate-200 text-slate-800",
  };

  // Set badge colours based on ticket priority
  const priorityStyles = {
    low: "bg-green-200 text-green-800",
    medium: "bg-yellow-200 text-yellow-800",
    high: "bg-orange-200 text-orange-800",
    urgent: "bg-red-200 text-red-800",
  };

  if (isLoading) {
    return <p className="text-slate-500">Loading dashboard...</p>;
  }

  if (error) {
    return <p className="text-red-600">{error}</p>;
  }

  return (
    <div>
      {/* Page Heading */}
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-slate-800">
          Dashboard Overview
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Welcome back! Here's what's happening with your support tickets.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="mt-6 sm:mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-xl border border-slate-100 bg-white p-4 sm:p-6 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Total Tickets</p>
          <h2 className="mt-3 sm:mt-4 text-3xl font-bold text-slate-800">
            {dashboardData?.totalTickets}
          </h2>
          <p className="mt-2 text-xs text-slate-400">All submitted tickets</p>
        </div>

        <div className="rounded-xl border border-slate-100 bg-white p-4 sm:p-6 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Open Tickets</p>
          <h2 className="mt-3 sm:mt-4 text-3xl font-bold text-blue-600">
            {dashboardData?.openTickets}
          </h2>
          <p className="mt-2 text-xs text-slate-400">Waiting for attention</p>
        </div>

        <div className="rounded-xl border border-slate-100 bg-white p-4 sm:p-6 shadow-sm">
          <p className="text-sm font-medium text-slate-500">In Progress</p>
          <h2 className="mt-3 sm:mt-4 text-3xl font-bold text-orange-500">
            {dashboardData?.inProgressTickets}
          </h2>
          <p className="mt-2 text-xs text-slate-400">
            Currently being handled
          </p>
        </div>

        <div className="rounded-xl border border-slate-100 bg-white p-4 sm:p-6 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Resolved</p>
          <h2 className="mt-3 sm:mt-4 text-3xl font-bold text-green-600">
            {dashboardData?.resolvedTickets}
          </h2>
          <p className="mt-2 text-xs text-slate-400">
            Successfully completed
          </p>
        </div>
      </div>

      {/* Recent Tickets */}
      <div className="mt-8 sm:mt-10 overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm">

        {/* Responsive section heading */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-slate-100 p-4 sm:p-6">
          <div>
            <h2 className="text-lg font-semibold text-slate-800">
              Recent Tickets
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Overview of recently submitted tickets
            </p>
          </div>

          <button
            onClick={() => navigate("/tickets")}
            className="cursor-pointer self-start text-sm font-medium text-blue-600 hover:text-blue-700"
          >
            View All
          </button>
        </div>

        {/* Horizontal scrolling for smaller screens */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-6 py-4 font-semibold">Ticket ID</th>
                <th className="px-6 py-4 font-semibold">Subject</th>
                <th className="px-6 py-4 font-semibold">Customer</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold">Priority</th>
                <th className="px-6 py-4 font-semibold">Date</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {dashboardData?.recentTickets?.length === 0 ? (
                <tr>
                  <td
                    colSpan="6"
                    className="px-6 py-8 text-center text-sm text-slate-500"
                  >
                    No tickets found.
                  </td>
                </tr>
              ) : (
                dashboardData?.recentTickets?.map((ticket) => (
                  <tr key={ticket._id} className="hover:bg-slate-50">
                    <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-600">
                      {ticket._id}
                    </td>

                    <td className="whitespace-nowrap px-6 py-4 text-sm font-medium">
                      <button
                        onClick={() => navigate(`/tickets/${ticket._id}`)}
                        className="cursor-pointer text-blue-600 hover:text-blue-700 hover:underline"
                      >
                        {ticket.subject}
                      </button>
                    </td>

                    <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-600">
                      {ticket.customer
                        ? `${ticket.customer.fname} ${ticket.customer.lname}`
                        : "Unknown"}
                    </td>

                    <td className="whitespace-nowrap px-6 py-4">
                      <span
                        className={`inline-flex items-center justify-center min-w-24 rounded-full px-3 py-1 text-xs font-medium capitalize ${
                          statusStyles[ticket.status] ||
                          "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {ticket.status.replace("-", " ")}
                      </span>
                    </td>

                    <td className="whitespace-nowrap px-6 py-4">
                      <span
                        className={`inline-flex items-center justify-center min-w-24 rounded-full px-3 py-1 text-xs font-medium capitalize ${
                          priorityStyles[ticket.priority] ||
                          "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {ticket.priority}
                      </span>
                    </td>

                    <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-600">
                      {new Date(ticket.createdAt).toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;