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
  const [assignedAgent, setAssignedAgent] = useState(ticket.assignedTo || null);

  useEffect(() => {
    const fetchAgents = async () => {
      try {
        const { response, data } = await getAgents(token);

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch agents");
        }

        // Only show active agents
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

      // Find the selected agent and update the displayed name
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

  return (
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
            {assignedAgent
              ? `${assignedAgent.fname} ${assignedAgent.lname}`
              : "No Agent"}
          </span>
        </div>

        {/* Assign Agent - Admin only */}
        {user?.role === "admin" && (
          <div className="border-t border-slate-200 pt-4">
            <label className="mb-2 block text-sm font-medium text-slate-700">
              {ticket.assignedTo ? "Reassign Agent" : "Assign Agent"}
            </label>

            <select
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
              value={selectedAgent}
              onChange={(e) => setSelectedAgent(e.target.value)}
              disabled={isLoadingAgents}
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
              disabled={isAssigning || isLoadingAgents || !selectedAgent}
              className="mt-3 w-full rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
              Assign Agent
            </button>
          </div>
        )}

        <div className="flex items-center justify-between">
          <span className="text-sm text-slate-500">Last Updated</span>
          <span className="text-sm font-medium text-slate-800">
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
  );
}

export default TicketInfo;
