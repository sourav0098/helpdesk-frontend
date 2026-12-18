
import { NavLink, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";

function SideBar({ isOpen, onClose }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // Log out the user and redirect to login page
  const handleLogout = () => {
    logout();
    onClose();
    navigate("/login");
  };

  // Reuse the same styling for all navigation links
  const linkStyles = ({ isActive }) =>
    `block text-sm font-medium p-3 rounded-lg ${
      isActive
        ? "text-white bg-slate-800"
        : "text-slate-300 hover:text-white hover:bg-slate-800"
    }`;

  return (
    <aside
      className={`fixed top-0 left-0 z-50 w-64 min-h-screen bg-slate-900 text-white p-5 transition-transform duration-300
      ${isOpen ? "translate-x-0" : "-translate-x-full"}
      md:translate-x-0`}
    >
      <h2 className="text-2xl font-bold mb-8">HelpDesk</h2>

      <nav>
        <ul className="flex flex-col gap-4 list-none">

          {/* Admin-only links */}
          {user?.role === "admin" && (
            <>
              <li>
                <NavLink to="/dashboard" className={linkStyles} onClick={onClose}>
                  Dashboard
                </NavLink>
              </li>

              <li>
                <NavLink to="/agents" className={linkStyles} onClick={onClose}>
                  Agents
                </NavLink>
              </li>
            </>
          )}

          {/* Links available to all authenticated users */}
          <li>
            <NavLink to="/tickets" className={linkStyles} onClick={onClose}>
              Tickets
            </NavLink>
          </li>

          {/* Customer and Admin only */}
          {["customer", "admin"].includes(user?.role) && (
            <li>
              <NavLink to="/create-ticket" className={linkStyles} onClick={onClose}>
                Create Ticket
              </NavLink>
            </li>
          )}

          <li>
            <NavLink to="/profile" className={linkStyles} onClick={onClose}>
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