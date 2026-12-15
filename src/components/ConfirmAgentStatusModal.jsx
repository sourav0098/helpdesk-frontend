import Modal from "./Modal";

function ConfirmAgentStatusModal({
  isOpen,
  onClose,
  onConfirm,
  isUpdating,
  isActive,
  agentName,
  statusError,
}) {
  const action = isActive ? "Deactivate" : "Activate";

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="text-center">
        <h2 className="text-xl font-bold text-slate-800">{action} Agent?</h2>

        <p className="mt-2 text-sm text-slate-500">
          Are you sure you want to {action.toLowerCase()}{" "}
          <strong>{agentName}</strong>?
        </p>
        {statusError && (
          <p className="mt-3 text-sm text-red-600">{statusError}</p>
        )}

        <div className="mt-6 flex justify-center gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={isUpdating}
            className="cursor-pointer rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={isUpdating}
            className={`cursor-pointer rounded-md px-4 py-2 text-sm font-medium text-white ${
              isActive
                ? "bg-red-600 hover:bg-red-700"
                : "bg-green-600 hover:bg-green-700"
            }`}
          >
            {isUpdating ? "Updating..." : action}
          </button>
        </div>
      </div>
    </Modal>
  );
}

export default ConfirmAgentStatusModal;
