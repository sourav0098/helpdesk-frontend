
import Modal from "./Modal";

function ConfirmDeleteModal({
  isOpen,
  onClose,
  onConfirm,
  isDeleting,
}) {
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600">
          <span className="text-2xl">!</span>
        </div>

        <h2 className="text-xl font-bold text-slate-800">
          Delete Ticket?
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          Are you sure you want to delete this ticket?
          This action cannot be undone.
        </p>

        <div className="mt-6 flex justify-center gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={isDeleting}
            className="cursor-pointer rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={isDeleting}
            className="cursor-pointer rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-50"
          >
            {isDeleting ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
    </Modal>
  );
}

export default ConfirmDeleteModal;
