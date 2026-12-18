
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { getAgents, assignTicket } from "../services/ticketService";

function TicketInfo({ ticket, user }) {
  const { token } = useAuth();

  const [agents, setAgents] = useState([]);
  const [isLoadingAgents, setIsLoadingAgents] = useState(true);
  const [isAssigning, setIsAssigning] = useState(false);

  const [selectedAgent, setSelectedAgent] = useState(
    ticket.assignedTo?._id || "",
  );

  const [assignedAgent, setAssignedAgent] = useState(
    ticket.assignedTo || null,
  );

  useEffect(() => {
    const fetchAgents = async () => {
      try {
        const { response, data } = await getAgents(token);

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch agents");
        }

        setAgents(data.agents.filter((agent) => agent.isActive));
      } catch (error) {
        console.error(error.message);
      } finally {
        setIsLoadingAgents(false);
      }
    };

    fetchAgents();
  }, [token]);

  const handleAssign = async () => {
    if (!selectedAgent) return;

    try {
      setIsAssigning(true);

      const { response, data } = await assignTicket(
        token,
        ticket._id,
        selectedAgent,
      );

      if (!response.ok) {
        throw new Error(data.message || "Failed to assign agent");
      }

      const agent = agents.find((agent) => agent._id === selectedAgent);

      if (agent) {
        setAssignedAgent(agent);
      }
    } catch (error) {
      console.error(error.message);
    } finally {
      setIsAssigning(false);
    }
  };

  const priorityStyles = {
    low: "bg-green-200 text-green-800",
    medium: "bg-yellow-200 text-yellow-800",
    high: "bg-orange-200 text-orange-800",
    urgent: "bg-red-200 text-red-800",
  };

  return (
    <div className="w-full min-w-0 rounded-xl border border-slate-100 bg-white p-4 shadow-sm sm:p-6 lg:w-80 lg:shrink-0">
      <h2 className="mb-5 text-lg font-semibold text-slate-800 sm:mb-6">
        Ticket Information
      </h2>

      <div className="space-y-5">
        {/* Priority */}
        <div className="flex items-center justify-between gap-3">
          <span className="shrink-0 text-sm text-slate-500">Priority</span>

          <span
            className={`min-w-18 rounded-full px-3 py-1 text-center text-xs font-medium capitalize ${
              priorityStyles[ticket.priority] || "bg-slate-200 text-slate-800"
            }`}
          >
            {ticket.priority}
          </span>
        </div>

        {/* Category */}
        <div className="flex items-center justify-between gap-3">
          <span className="shrink-0 text-sm text-slate-500">Category</span>

          <span className="text-right text-sm font-medium capitalize text-slate-800 break-words">
            {ticket.category}
          </span>
        </div>

        {/* Created By */}
        <div className="flex items-center justify-between gap-3">
          <span className="shrink-0 text-sm text-slate-500">Created By</span>

          <span className="min-w-0 text-right text-sm font-medium text-slate-800 break-words">
            {ticket.customer?.fname} {ticket.customer?.lname}
          </span>
        </div>

        {/* Assigned To */}
        <div className="flex items-center justify-between gap-3">
          <span className="shrink-0 text-sm text-slate-500">Assigned To</span>

          <span className="min-w-0 text-right text-sm font-medium text-slate-800 break-words">
            {assignedAgent
              ? `${assignedAgent.fname} ${assignedAgent.lname}`
              : "No Agent"}
          </span>
        </div>

        {/* Assign Agent - Admin only */}
        {user?.role === "admin" && (
          <div className="border-t border-slate-100 pt-5">
            <label className="mb-2 block text-sm font-medium text-slate-700">
              {assignedAgent ? "Reassign Agent" : "Assign Agent"}
            </label>

            <select
              className="w-full min-w-0 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500"
              value={selectedAgent}
              onChange={(e) => setSelectedAgent(e.target.value)}
              disabled={isLoadingAgents || isAssigning}
            >
              <option value="" disabled>
                {isLoadingAgents ? "Loading agents..." : "Select an agent"}
              </option>

              {agents.map((agent) => (
                <option key={agent._id} value={agent._id}>
                  {agent.fname} {agent.lname}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={handleAssign}
              disabled={
                isAssigning ||
                isLoadingAgents ||
                !selectedAgent ||
                selectedAgent === assignedAgent?._id
              }
              className="mt-3 w-full rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition cursor-pointer hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isAssigning ? "Assigning..." : "Assign Agent"}
            </button>
          </div>
        )}

        {/* Last Updated */}
        <div className="flex items-start justify-between gap-3 border-t border-slate-100 pt-5">
          <span className="shrink-0 text-sm text-slate-500">
            Last Updated
          </span>

          <span className="min-w-0 text-right text-sm font-medium text-slate-800">
            {new Date(ticket.updatedAt).toLocaleString("en-IN", {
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
  );
}

export default TicketInfo;
