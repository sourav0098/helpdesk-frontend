
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { getAgents } from "../services/ticketService";
import { updateUserStatus } from "../services/userService";
import ConfirmAgentStatusModal from "../components/ConfirmAgentStatusModal";
import AddAgentModal from "../components/AddAgentModal";

function Agents() {
  const { token } = useAuth();

  const [agents, setAgents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const totalAgents = agents.length;
  const activeAgents = agents.filter((agent) => agent.isActive).length;
  const inactiveAgents = agents.filter((agent) => !agent.isActive).length;

  const [selectedAgent, setSelectedAgent] = useState(null);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [statusError, setStatusError] = useState("");

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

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

  const openStatusModal = (agent) => {
    setSelectedAgent(agent);
    setStatusError("");
    setIsConfirmOpen(true);
  };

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

  // Refresh the agent list after creating a new agent
  const refreshAgents = async () => {
    try {
      const { response, data } = await getAgents(token);

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch agents");
      }

      setAgents(data.agents);
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <div className="w-full min-w-0">
      {/* Page Header */}
      <div className="mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-800 sm:text-2xl">
            Agent Management
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Manage your support team and account status.
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="w-full cursor-pointer rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-700 sm:w-auto sm:py-2.5"
        >
          Add Agent
        </button>
      </div>

      {/* Summary Cards */}
      <div className="mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:flex-wrap sm:gap-5">
        <div className="min-w-0 flex-1 rounded-xl border border-slate-100 bg-white p-4 shadow-sm sm:min-w-40 sm:p-6">
          <p className="text-sm text-slate-500">Total Agents</p>
          <h2 className="mt-2 text-2xl font-bold text-slate-800">
            {totalAgents}
          </h2>
        </div>

        <div className="min-w-0 flex-1 rounded-xl border border-slate-100 bg-white p-4 shadow-sm sm:min-w-40 sm:p-6">
          <p className="text-sm text-slate-500">Active Agents</p>
          <h2 className="mt-2 text-2xl font-bold text-green-600">
            {activeAgents}
          </h2>
        </div>

        <div className="min-w-0 flex-1 rounded-xl border border-slate-100 bg-white p-4 shadow-sm sm:min-w-40 sm:p-6">
          <p className="text-sm text-slate-500">Inactive Agents</p>
          <h2 className="mt-2 text-2xl font-bold text-red-600">
            {inactiveAgents}
          </h2>
        </div>
      </div>

      {/* Agents Table */}
      <div className="overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm">
        <div className="border-b border-slate-100 p-4 sm:p-6">
          <h2 className="text-lg font-semibold text-slate-800">All Agents</h2>

          <p className="mt-1 text-sm text-slate-500">
            View and manage your registered support agents.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left text-sm">
            <thead className="bg-slate-50 text-xs text-slate-500 uppercase">
              <tr>
                <th className="px-4 py-4 font-medium sm:px-6">Agent</th>
                <th className="px-4 py-4 font-medium sm:px-6">Email</th>
                <th className="px-4 py-4 font-medium sm:px-6">Status</th>
                <th className="px-4 py-4 font-medium sm:px-6">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {isLoading ? (
                <tr>
                  <td
                    colSpan="4"
                    className="px-6 py-10 text-center text-slate-500"
                  >
                    Loading agents...
                  </td>
                </tr>
              ) : error ? (
                <tr>
                  <td
                    colSpan="4"
                    className="px-6 py-10 text-center text-red-600"
                  >
                    {error}
                  </td>
                </tr>
              ) : agents.length === 0 ? (
                <tr>
                  <td
                    colSpan="4"
                    className="px-6 py-10 text-center text-slate-500"
                  >
                    No agents found.
                  </td>
                </tr>
              ) : (
                agents.map((agent) => (
                  <tr key={agent._id} className="transition hover:bg-slate-50">
                    <td className="px-4 py-4 font-medium text-slate-800 sm:px-6">
                      {agent.fname} {agent.lname}
                    </td>

                    <td className="px-4 py-4 text-slate-600 sm:px-6">
                      {agent.email}
                    </td>

                    <td className="px-4 py-4 sm:px-6">
                      <span
                        className={`inline-flex min-w-24 items-center justify-center rounded-full px-3 py-1 text-xs font-medium ${
                          agent.isActive
                            ? "bg-green-200 text-green-800"
                            : "bg-red-200 text-red-800"
                        }`}
                      >
                        {agent.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>

                    <td className="px-4 py-4 sm:px-6">
                      <button
                        onClick={() => openStatusModal(agent)}
                        className={`cursor-pointer whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                          agent.isActive
                            ? "border-red-200 text-red-600 hover:bg-red-100"
                            : "border-green-200 text-green-700 hover:bg-green-100"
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

      {/* Confirmation Agent Activation or Deactivation Modal */}
      <ConfirmAgentStatusModal
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={() => handleStatusChange(selectedAgent)}
        isUpdating={isUpdating}
        isActive={selectedAgent?.isActive}
        statusError={statusError}
        agentName={`${selectedAgent?.fname || ""} ${selectedAgent?.lname || ""}`}
      />

      {/* Add new agent modal */}
      <AddAgentModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAgentCreated={refreshAgents}
      />
    </div>
  );
}

export default Agents;