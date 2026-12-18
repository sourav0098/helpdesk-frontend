import { Routes, Route } from "react-router";
import { Toaster } from "sonner";

import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Tickets from "./pages/Tickets";
import CreateTicket from "./pages/CreateTicket";
import Profile from "./pages/Profile";
import TicketDetails from "./pages/TicketDetails";
import Agents from "./pages/Agents";
import NotFound from "./pages/NotFound"

import DashboardLayout from "./components/DashboardLayout";
import ProtectedRoute from "./components/ProtectedRoutes";

function App() {
  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#dcfce7",
            color: "#166534",
            border: "1px solid #e2e8f0",
            borderRadius: "10px",
            padding: "14px",
          },
          className: "my-toast",
        }}
      />

      <Routes>
        {/* All dashboard pages require authentication */}
        <Route element={<ProtectedRoute />}>
          <Route element={<DashboardLayout />}>
            {/* Admin-only pages */}
            <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/agents" element={<Agents />} />
            </Route>

            {/* Pages accessible to all authenticated users */}
            <Route path="/tickets" element={<Tickets />} />
            <Route path="/tickets/:id" element={<TicketDetails />} />
            <Route path="/profile" element={<Profile />} />

            {/* Admin and Customer-only page */}
            <Route
              element={<ProtectedRoute allowedRoles={["admin", "customer"]} />}
            >
              <Route path="/create-ticket" element={<CreateTicket />} />
            </Route>
          </Route>
        </Route>

        {/* Public authentication pages */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* 404 - Handle unknown URLs */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
