import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../../hooks/useAuth";
import {
  LayoutDashboard,
  Pill,
  Search,
  Package,
  HeartHandshake,
  User,
  LogOut,
  Building2,
  CheckCircle,
  Users,
} from "lucide-react";

function DashboardSidebar() {

  const navigate = useNavigate();
  const { logout } = useAuth();
  const [organizationMode, setOrganizationMode] = useState(true); // Toggle for organization mode

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <aside className="w-64 min-h-screen bg-white border-r shadow-sm">

      <nav className="p-5 space-y-2">
        {/* Regular User Menu */}
        {!organizationMode && (
          <>
            <button
              onClick={() => navigate("/dashboard")}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-blue-600 text-white"
            >
              <LayoutDashboard size={20} />
              Dashboard
            </button>

            <button
              onClick={() => navigate("/donate")}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition"
            >
              <Pill size={20} />
              Donate Medicine
            </button>

            <button
              onClick={() => navigate("/find-medicine")}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition"
            >
              <Search size={20} />
              Find Medicine
            </button>

            <button
              onClick={() => navigate("/my-donations")}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition"
            >
              <Package size={20} />
              My Donations
            </button>

            <button
              onClick={() => navigate("/my-requests")}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition"
            >
              <HeartHandshake size={20} />
              My Requests
            </button>

            <button
              onClick={() => navigate("/profile")}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition"
            >
              <User size={20} />
              Profile
            </button>

            <hr className="my-4" />

            <button
              onClick={() => setOrganizationMode(true)}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-purple-50 hover:text-purple-600 transition text-purple-600 font-semibold"
            >
              <Building2 size={20} />
              Org Mode
            </button>
          </>
        )}

        {/* Organization Menu */}
        {organizationMode && (
          <>
            <button
              onClick={() => navigate("/organization/dashboard")}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-blue-600 text-white"
            >
              <LayoutDashboard size={20} />
              Organization
            </button>

            <button
              onClick={() => navigate("/organization/verify-donations")}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition"
            >
              <CheckCircle size={20} />
              Verify Donations
            </button>

            <button
              onClick={() => navigate("/organization/inventory")}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition"
            >
              <Package size={20} />
              Inventory
            </button>

            <button
              onClick={() => navigate("/organization/beneficiaries")}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition"
            >
              <Users size={20} />
              Beneficiaries
            </button>

            <button
              onClick={() => navigate("/profile")}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition"
            >
              <User size={20} />
              Profile
            </button>

            <hr className="my-4" />

            <button
              onClick={() => setOrganizationMode(false)}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-green-50 hover:text-green-600 transition text-green-600 font-semibold"
            >
              <Pill size={20} />
              User Mode
            </button>
          </>
        )}

        <hr className="my-4" />

        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 transition"
        >
          <LogOut size={20} />
          Logout
        </button>


      </nav>
    </aside>
  );
}
export default DashboardSidebar;