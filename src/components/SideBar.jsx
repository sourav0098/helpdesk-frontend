import { NavLink } from "react-router";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router";

function SideBar() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  // Log out the user and redirect to login page
  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <aside className="fixed w-64 min-h-screen bg-slate-900 text-white p-5">
      <h2 className="text-2xl font-bold mb-8">HelpDesk</h2>

      <nav>
        <ul className="flex flex-col gap-4 list-none">
          <li>
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                `block text-sm font-medium p-3 rounded-lg ${
                  isActive
                    ? "text-white bg-slate-800"
                    : "text-slate-300 hover:text-white hover:bg-slate-800"
                }`
              }
            >
              Dashboard
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/agents"
              className={({ isActive }) =>
                `block text-sm font-medium p-3 rounded-lg ${
                  isActive
                    ? "text-white bg-slate-800"
                    : "text-slate-300 hover:text-white hover:bg-slate-800"
                }`
              }
            >
              Agents
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/tickets"
              className={({ isActive }) =>
                `block text-sm font-medium p-3 rounded-lg ${
                  isActive
                    ? "text-white bg-slate-800"
                    : "text-slate-300 hover:text-white hover:bg-slate-800"
                }`
              }
            >
              Tickets
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/create-ticket"
              className={({ isActive }) =>
                `block text-sm font-medium p-3 rounded-lg ${
                  isActive
                    ? "text-white bg-slate-800"
                    : "text-slate-300 hover:text-white hover:bg-slate-800"
                }`
              }
            >
              Create Ticket
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/profile"
              className={({ isActive }) =>
                `block text-sm font-medium p-3 rounded-lg ${
                  isActive
                    ? "text-white bg-slate-800"
                    : "text-slate-300 hover:text-white hover:bg-slate-800"
                }`
              }
            >
              My Profile
            </NavLink>
          </li>
          <li>
            <button
              type="button"
              onClick={handleLogout}
              className="block w-full text-left text-slate-300 text-sm font-medium p-3 rounded-lg hover:text-white hover:bg-slate-800"
            >
              Logout
            </button>
          </li>
        </ul>
      </nav>
    </aside>
  );
}

export default SideBar;
