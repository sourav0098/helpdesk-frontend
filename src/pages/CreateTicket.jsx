
function CreateTicket() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800">
        Create Ticket
      </h1>

      <p className="text-slate-500 mt-2">
        Submit a new support request.
      </p>

      <div className="bg-white p-6 rounded-xl shadow-sm mt-8 max-w-2xl">
        <form>
          {/* Ticket Title */}
          <div className="mb-5">
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Ticket Title
            </label>

            <input
              type="text"
              placeholder="Enter ticket title"
              className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Category */}
          <div className="mb-5">
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Category
            </label>

            <select className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500">
              <option value="">Select a category</option>
              <option value="technical">Technical Issue</option>
              <option value="billing">Billing</option>
              <option value="account">Account Issue</option>
              <option value="other">Other</option>
            </select>
          </div>

          {/* Priority */}
          <div className="mb-5">
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Priority
            </label>

            <select className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500">
              <option value="">Select priority</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          {/* Description */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Description
            </label>

            <textarea
              rows="5"
              placeholder="Describe your issue in detail..."
              className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            />
          </div>

          {/* Submit */}
          <div className="flex justify-end">
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-3 rounded-lg transition"
            >
              Submit Ticket
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateTicket;
