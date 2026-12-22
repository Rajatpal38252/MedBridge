import DashboardLayout from "../Layouts/DashboardLayout";
import StatsCard from "../components/Dashboard/StatsCard";
import { mockCurrentOrg, mockOrganizations } from "../data/mockOrganizations";
import { mockPendingVerifications } from "../data/mockPendingVerifications";
import { mockInventoryData } from "../data/mockInventoryData";
import { mockBeneficiaries } from "../data/mockBeneficiaries";
import { Package, CheckCircle, TrendingUp, Heart, Zap } from "lucide-react";
import { useNavigate } from "react-router-dom";

function OrganizationDashboard() {
  const navigate = useNavigate();

  const pendingCount = mockPendingVerifications.length;
  const medicinesReceived = 245;
  const medicinesDistributed = 198;
  const beneficiariesHelped = 1250;
  const aiAccuracy = 96.5;

  const stats = [
    {
      title: "Total Medicines Received",
      value: medicinesReceived.toString(),
      color: "text-blue-600",
      icon: Package,
    },
    {
      title: "Pending Verification",
      value: pendingCount.toString(),
      color: "text-yellow-600",
      icon: TrendingUp,
    },
    {
      title: "Medicines Distributed",
      value: medicinesDistributed.toString(),
      color: "text-green-600",
      icon: CheckCircle,
    },
    {
      title: "Beneficiaries Helped",
      value: beneficiariesHelped.toString(),
      color: "text-pink-600",
      icon: Heart,
    },
    {
      title: "AI Verification Accuracy",
      value: `${aiAccuracy}%`,
      color: "text-purple-600",
      icon: Zap,
    },
  ];

  return (
    <DashboardLayout>
      <div>
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            Organization Dashboard
          </h1>
          <p className="text-gray-600 mt-2">
            Welcome back, {mockCurrentOrg.name}
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.title}
                className="bg-white rounded-xl shadow-md p-6 border-l-4 border-blue-500 hover:shadow-lg transition"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-gray-500 text-sm">{stat.title}</h3>
                    <h1 className={`text-2xl font-bold mt-2 ${stat.color}`}>
                      {stat.value}
                    </h1>
                  </div>
                  <Icon size={24} className={stat.color} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Pending Verifications Preview */}
          <div className="bg-white rounded-2xl shadow-md p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-800">
                Pending Verifications
              </h2>
              <button
                onClick={() => navigate("/organization/verify-donations")}
                className="text-blue-600 hover:text-blue-800 text-sm font-semibold"
              >
                View All →
              </button>
            </div>

            <div className="space-y-3">
              {mockPendingVerifications.slice(0, 3).map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between items-center p-3 bg-gray-50 rounded-lg"
                >
                  <div>
                    <p className="font-semibold text-gray-800">
                      {item.medicineName}
                    </p>
                    <p className="text-sm text-gray-500">By: {item.donor}</p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      item.aiScore >= 90
                        ? "bg-green-100 text-green-700"
                        : item.aiScore >= 85
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-orange-100 text-orange-700"
                    }`}
                  >
                    {item.aiScore}% Match
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Inventory Overview */}
          <div className="bg-white rounded-2xl shadow-md p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-800">
                Inventory Overview
              </h2>
              <button
                onClick={() => navigate("/organization/inventory")}
                className="text-blue-600 hover:text-blue-800 text-sm font-semibold"
              >
                View All →
              </button>
            </div>

            <div className="space-y-3">
              {mockInventoryData.slice(0, 3).map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between items-center p-3 bg-gray-50 rounded-lg"
                >
                  <div>
                    <p className="font-semibold text-gray-800">
                      {item.medicineName}
                    </p>
                    <p className="text-sm text-gray-500">
                      {item.quantity} {item.unit}
                    </p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      item.storageStatus === "Excellent"
                        ? "bg-blue-100 text-blue-700"
                        : item.storageStatus === "Good"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {item.storageStatus}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Navigation */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <button
            onClick={() => navigate("/organization/verify-donations")}
            className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-2xl shadow-md p-6 hover:shadow-lg transition text-left border-l-4 border-yellow-500"
          >
            <h3 className="text-lg font-bold text-yellow-800">
              Verify Donations
            </h3>
            <p className="text-sm text-yellow-600 mt-2">
              Review and verify pending medicine donations with AI assistance
            </p>
            <p className="text-2xl font-bold text-yellow-700 mt-3">
              {pendingCount}
            </p>
          </button>

          <button
            onClick={() => navigate("/organization/inventory")}
            className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl shadow-md p-6 hover:shadow-lg transition text-left border-l-4 border-blue-500"
          >
            <h3 className="text-lg font-bold text-blue-800">
              View Inventory
            </h3>
            <p className="text-sm text-blue-600 mt-2">
              Manage and track your medicine inventory and storage
            </p>
            <p className="text-2xl font-bold text-blue-700 mt-3">
              {mockInventoryData.length}
            </p>
          </button>

          <button
            onClick={() => navigate("/organization/beneficiaries")}
            className="bg-gradient-to-br from-pink-50 to-pink-100 rounded-2xl shadow-md p-6 hover:shadow-lg transition text-left border-l-4 border-pink-500"
          >
            <h3 className="text-lg font-bold text-pink-800">
              View Beneficiaries
            </h3>
            <p className="text-sm text-pink-600 mt-2">
              Track people helped through medicine distribution
            </p>
            <p className="text-2xl font-bold text-pink-700 mt-3">
              {beneficiariesHelped}
            </p>
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default OrganizationDashboard;
