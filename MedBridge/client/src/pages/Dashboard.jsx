import DashboardLayout from "../Layouts/DashboardLayout";
import DashboardCards from "../components/Dashboard/DashboardCards";
import RecentDonations from "../components/Dashboard/RecentDonations";
import NearbyRequests from "../components/Dashboard/NearbyRequests";

function Dashboard() {
  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold text-gray-800">
        Welcome to MedBridge Dashboard
      </h1>

      <p className="text-gray-600 mt-2">
        Manage your medicine donations and requests from here.
      </p>

      <div className="mt-8">
        <DashboardCards />
      </div>

      <div className="grid lg:grid-cols-2 gap-8 mt-8">
        <RecentDonations />
        <NearbyRequests />
      </div>
    </DashboardLayout>
  );
}

export default Dashboard;