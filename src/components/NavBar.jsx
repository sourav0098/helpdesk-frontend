import { useAuth } from "../context/AuthContext";

function NavBar() {
  // Get logged-in user
  const { user } = useAuth();

  return (
    <header className="bg-white h-16 flex items-center justify-between px-8 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-800">Dashboard</h2>

      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
          {user.fname.charAt(0).toUpperCase()}
        </div>

        <div>
          <p className="text-sm font-medium text-slate-800 capitalize">
            {user.fname} {user.lname}
          </p>
          <p className="text-xs text-slate-500 capitalize">{user.role}</p>
        </div>
      </div>
    </header>
  );
}

export default NavBar;
