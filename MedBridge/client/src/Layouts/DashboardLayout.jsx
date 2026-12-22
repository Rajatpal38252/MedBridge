import { Navigate } from "react-router-dom";
import DashboardNavbar from "../components/Dashboard/DashboardNavbar";
import DashboardSidebar from "../components/Dashboard/DashboardSidebar";
import { useAuth } from "../hooks/useAuth";

function DashboardLayout({ children }) {
  const { isLoggedIn: loggedIn } = useAuth();

  if (!loggedIn) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <DashboardNavbar />

      {/* Sidebar + Page Content */}
      <div className="flex">
        <DashboardSidebar />

        <main className="flex-1 p-8">
          {children}
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;