function Home() {
  return (
    <div>
      {/* Page Heading */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Dashboard Overview
          </h1>
          <p className="text-slate-500 mt-2">
            Welcome back! Here's what's happening with your support tickets.
          </p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mt-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <p className="text-sm font-medium text-slate-500">Total Tickets</p>
          <h2 className="text-3xl font-bold text-slate-800 mt-4">128</h2>
          <p className="text-xs text-slate-400 mt-2">All submitted tickets</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <p className="text-sm font-medium text-slate-500">Open Tickets</p>
          <h2 className="text-3xl font-bold text-blue-600 mt-4">24</h2>
          <p className="text-xs text-slate-400 mt-2">Waiting for attention</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <p className="text-sm font-medium text-slate-500">In Progress</p>
          <h2 className="text-3xl font-bold text-orange-500 mt-4">32</h2>
          <p className="text-xs text-slate-400 mt-2">Currently being handled</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <p className="text-sm font-medium text-slate-500">Resolved</p>
          <h2 className="text-3xl font-bold text-green-600 mt-4">72</h2>
          <p className="text-xs text-slate-400 mt-2">Successfully completed</p>
        </div>
      </div>

      {/* Recent Tickets */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 mt-10">
        <div className="flex items-center justify-between p-6 border-b border-slate-100">
          <div>
            <h2 className="text-lg font-semibold text-slate-800">
              Recent Tickets
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Overview of recently submitted tickets
            </p>
          </div>

          <button className="text-sm font-medium text-blue-600 hover:text-blue-700">
            View All
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-6 py-4">Ticket ID</th>
                <th className="px-6 py-4">Subject</th>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Priority</th>
                <th className="px-6 py-4">Date</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              <tr className="hover:bg-slate-50">
                <td className="px-6 py-4 text-sm font-medium text-blue-600">
                  #TK-1024
                </td>
                <td className="px-6 py-4 text-sm font-medium text-slate-800">
                  Unable to reset password
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">John Smith</td>
                <td className="px-6 py-4">
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                    Open
                  </span>
                </td>
                <td className="px-6 py-4 text-sm font-medium text-red-600">
                  High
                </td>
                <td className="px-6 py-4 text-sm text-slate-500">
                  Dec 13, 2026
                </td>
              </tr>

              <tr className="hover:bg-slate-50">
                <td className="px-6 py-4 text-sm font-medium text-blue-600">
                  #TK-1023
                </td>
                <td className="px-6 py-4 text-sm font-medium text-slate-800">
                  Payment issue with subscription
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">
                  Sarah Wilson
                </td>
                <td className="px-6 py-4">
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-700">
                    In Progress
                  </span>
                </td>
                <td className="px-6 py-4 text-sm font-medium text-orange-500">
                  Medium
                </td>
                <td className="px-6 py-4 text-sm text-slate-500">
                  Dec 12, 2026
                </td>
              </tr>

              <tr className="hover:bg-slate-50">
                <td className="px-6 py-4 text-sm font-medium text-blue-600">
                  #TK-1022
                </td>
                <td className="px-6 py-4 text-sm font-medium text-slate-800">
                  Website loading slowly
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">
                  David Brown
                </td>
                <td className="px-6 py-4">
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                    Resolved
                  </span>
                </td>
                <td className="px-6 py-4 text-sm font-medium text-slate-500">
                  Low
                </td>
                <td className="px-6 py-4 text-sm text-slate-500">
                  Dec 12, 2026
                </td>
              </tr>

              <tr className="hover:bg-slate-50">
                <td className="px-6 py-4 text-sm font-medium text-blue-600">
                  #TK-1021
                </td>
                <td className="px-6 py-4 text-sm font-medium text-slate-800">
                  Unable to access account
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">
                  Emily Davis
                </td>
                <td className="px-6 py-4">
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                    Open
                  </span>
                </td>
                <td className="px-6 py-4 text-sm font-medium text-red-600">
                  High
                </td>
                <td className="px-6 py-4 text-sm text-slate-500">
                  Dec 11, 2026
                </td>
              </tr>

              <tr className="hover:bg-slate-50">
                <td className="px-6 py-4 text-sm font-medium text-blue-600">
                  #TK-1020
                </td>
                <td className="px-6 py-4 text-sm font-medium text-slate-800">
                  Update billing information
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">
                  Michael Lee
                </td>
                <td className="px-6 py-4">
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                    Resolved
                  </span>
                </td>
                <td className="px-6 py-4 text-sm font-medium text-orange-500">
                  Medium
                </td>
                <td className="px-6 py-4 text-sm text-slate-500">
                  Dec 10, 2026
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Home;
