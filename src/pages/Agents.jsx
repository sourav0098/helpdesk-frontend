import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { getAgents } from "../services/ticketService";
import { updateUserStatus } from "../services/userService";
import ConfirmAgentStatusModal from "../components/ConfirmAgentStatusModal";

function Agents() {
  const { token } = useAuth();

  // Store agents fetched from the backend and track loading/error states
  const [agents, setAgents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  // Calculate agent counts from the current agents list
  const totalAgents = agents.length;
  const activeAgents = agents.filter((agent) => agent.isActive).length;
  const inactiveAgents = agents.filter((agent) => !agent.isActive).length;

  // Track which agent is selected for a status change
  const [selectedAgent, setSelectedAgent] = useState(null);

  // Track the confirmation modal and agent status update request
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  // Store any error returned while updating the agent's status
  const [statusError, setStatusError] = useState("");

  // Fetch all agents when the page loads or the authentication token changes
  useEffect(() => {
    const fetchAgents = async () => {
      try {
        setIsLoading(true);
        setError("");

        const { response, data } = await getAgents(token);

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch agents");
        }

        setAgents(data.agents);
      } catch (error) {
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchAgents();
  }, [token]);

  // Open the confirmation modal for the selected agent
  const openStatusModal = (agent) => {
    setSelectedAgent(agent);
    setIsConfirmOpen(true);
  };

  // Update the agent's status through the backend
  const handleStatusChange = async (agent) => {
    try {
      setIsUpdating(true);
      setStatusError("");

      const newStatus = !agent.isActive;

      const { response, data } = await updateUserStatus(
        token,
        agent._id,
        newStatus,
      );

      if (!response.ok) {
        throw new Error(data.message || "Failed to update agent status");
      }

      // Update only the changed agent instead of fetching the entire list again
      setAgents((prevAgents) =>
        prevAgents.map((item) =>
          item._id === agent._id ? { ...item, isActive: newStatus } : item,
        ),
      );

      setIsConfirmOpen(false);
      setSelectedAgent(null);
    } catch (error) {
      setStatusError(error.message);
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div>
      {/* Page Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Agent Management
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage your support team and account status.
          </p>
        </div>

        <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
          + Add Agent
        </button>
      </div>

      {/* Summary Cards */}
      <div className="mb-8 flex flex-wrap gap-5">
        <div className="min-w-40 flex-1 rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Total Agents</p>
          <h2 className="mt-2 text-2xl font-bold text-slate-800">
            {totalAgents}
          </h2>
        </div>

        <div className="min-w-40 flex-1 rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Active Agents</p>
          <h2 className="mt-2 text-2xl font-bold text-green-600">
            {activeAgents}
          </h2>
        </div>

        <div className="min-w-40 flex-1 rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Inactive Agents</p>
          <h2 className="mt-2 text-2xl font-bold text-red-600">
            {inactiveAgents}
          </h2>
        </div>
      </div>

      {/* Agents Table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-200 p-5">
          <h2 className="text-lg font-semibold text-slate-800">All Agents</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="px-6 py-4 font-medium">Agent</th>
                <th className="px-6 py-4 font-medium">Email</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-200">
              {isLoading ? (
                <tr>
                  <td
                    colSpan="4"
                    className="px-6 py-8 text-center text-slate-500"
                  >
                    Loading agents...
                  </td>
                </tr>
              ) : error ? (
                <tr>
                  <td
                    colSpan="4"
                    className="px-6 py-8 text-center text-red-600"
                  >
                    {error}
                  </td>
                </tr>
              ) : agents.length === 0 ? (
                <tr>
                  <td
                    colSpan="4"
                    className="px-6 py-8 text-center text-slate-500"
                  >
                    No agents found.
                  </td>
                </tr>
              ) : (
                // Render one row for each agent
                agents.map((agent) => (
                  <tr key={agent._id}>
                    <td className="px-6 py-4 font-medium text-slate-800">
                      {agent.fname} {agent.lname}
                    </td>

                    <td className="px-6 py-4 text-slate-600">{agent.email}</td>

                    <td className="px-6 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          agent.isActive
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {agent.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      <button
                        onClick={() => openStatusModal(agent)}
                        className={`font-medium ${
                          agent.isActive
                            ? "text-red-600 hover:text-red-700"
                            : "text-green-600 hover:text-green-700"
                        }`}
                      >
                        {agent.isActive ? "Deactivate" : "Activate"}
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Confirm the status change before updating the agent */}
      <ConfirmAgentStatusModal
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={() => handleStatusChange(selectedAgent)}
        isUpdating={isUpdating}
        isActive={selectedAgent?.isActive}
        statusError={statusError}
        agentName={`${selectedAgent?.fname || ""} ${selectedAgent?.lname || ""}`}
      />
    </div>
  );
}

export default Agents;