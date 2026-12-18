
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
      <div className="w-full min-w-0 text-center">
        <h2 className="text-xl font-bold text-slate-800">
          {action} Agent?
        </h2>

        <p className="mt-2 text-sm leading-relaxed text-slate-500 break-words">
          Are you sure you want to {action.toLowerCase()}{" "}
          <strong className="text-slate-700">{agentName}</strong>?
        </p>

        {statusError && (
          <p className="mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-600 break-words">
            {statusError}
          </p>
        )}

        {/* Actions */}
        <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-center sm:gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={isUpdating}
            className="w-full cursor-pointer rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={isUpdating}
            className={`w-full cursor-pointer rounded-lg px-4 py-2.5 text-sm font-medium text-white transition disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto ${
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
