import { Routes, Route } from "react-router";
import { Toaster } from "sonner";

import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Tickets from "./pages/Tickets";
import CreateTicket from "./pages/CreateTicket";
import Profile from "./pages/Profile";

import DashboardLayout from "./components/DashboardLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import TicketDetails from "./pages/TicketDetails";
import Agents from "./pages/Agents";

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
        <Route element={<ProtectedRoute />}>
          {/* Dashboard layout */}
          <Route element={<DashboardLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/agents" element={<Agents />} />
            <Route path="/tickets" element={<Tickets />} />
            <Route path="/tickets/:id" element={<TicketDetails />} />
            <Route path="/create-ticket" element={<CreateTicket />} />
            <Route path="/profile" element={<Profile />} />
          </Route>
        </Route>

        {/* Authentication pages */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </>
  );
}

export default App;
