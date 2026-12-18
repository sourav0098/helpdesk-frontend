
import { useState } from "react";
import SideBar from "./SideBar";
import NavBar from "./NavBar";
import { Outlet } from "react-router";

function DashboardLayout() {
  // Controls whether the mobile sidebar is open
  const [isOpen, setIsOpen] = useState(false);

  // Close the mobile sidebar
  const closeSidebar = () => {
    setIsOpen(false);
  };

  return (
    <div>
      <SideBar isOpen={isOpen} onClose={closeSidebar} />

      {/* Dark overlay behind the sidebar on mobile */}
      {isOpen && (
        <div
          onClick={closeSidebar}
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
        />
      )}

      <main className="min-h-screen md:ml-64">

        {/* Mobile hamburger button */}
        <div className="p-4 md:hidden">
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="rounded-lg border border-slate-200 bg-white p-2 text-slate-700 hover:bg-slate-100"
            aria-label="Open navigation menu"
          >
            ☰
          </button>
        </div>

        <NavBar />

        <div className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </div>

      </main>
    </div>
  );
}

export default DashboardLayout;
