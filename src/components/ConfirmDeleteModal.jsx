
import Modal from "./Modal";

function ConfirmDeleteModal({
  isOpen,
  onClose,
  onConfirm,
  isDeleting,
}) {
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="w-full min-w-0 text-center">
        {/* Warning Icon */}
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600">
          <span className="text-2xl">!</span>
        </div>

        <h2 className="text-xl font-bold text-slate-800">
          Delete Ticket?
        </h2>

        <p className="mt-2 text-sm leading-relaxed text-slate-500">
          Are you sure you want to delete this ticket?
          This action cannot be undone.
        </p>

        {/* Actions */}
        <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-center sm:gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={isDeleting}
            className="w-full cursor-pointer rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={isDeleting}
            className="w-full cursor-pointer rounded-lg bg-red-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
          >
            {isDeleting ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
    </Modal>
  );
}

export default ConfirmDeleteModal;
