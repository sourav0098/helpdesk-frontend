import SideBar from "./SideBar";
import NavBar from "./NavBar";
import { Outlet } from "react-router";

function DashboardLayout() {
  return (
    <div>
      <SideBar />

      <main className="ml-64 min-h-screen">
        <NavBar />

        <div className="p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default DashboardLayout;