import { useEffect, useState } from "react";
import { Heart, UserCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { getCurrentUser } from "../../utils/mockAuth";
import NotificationBell from "./NotificationBell";

function DashboardNavbar() {
  const navigate = useNavigate();
  const [user, setUser] = useState(getCurrentUser());

  useEffect(() => {
    const syncUser = () => setUser(getCurrentUser());
    syncUser();
    window.addEventListener("storage", syncUser);
    return () => window.removeEventListener("storage", syncUser);
  }, []);

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="w-full flex items-center justify-between px-8 py-4">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate("/dashboard") }>
          <Heart className="w-8 h-8 text-blue-600 fill-blue-500" />
          <div>
            <h1 className="text-2xl font-bold text-blue-600">MedBridge</h1>
            <p className="text-xs text-blue-500 font-semibold">HEALTHCARE NETWORK</p>
          </div>
        </div>

        <div className="flex items-center gap-5">
          <NotificationBell />

          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate("/profile")}>
            <UserCircle className="w-9 h-9 text-blue-600" />
            <div>
              <p className="font-semibold text-gray-800">{user?.name || "User"}</p>
              <p className="text-xs text-gray-500">Welcome Back</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default DashboardNavbar;