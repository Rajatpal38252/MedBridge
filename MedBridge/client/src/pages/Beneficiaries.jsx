import { useState } from "react";
import DashboardLayout from "../Layouts/DashboardLayout";
import { mockBeneficiaries } from "../data/mockBeneficiaries";
import { Heart, User, Pill, Calendar, Building2 } from "lucide-react";

function Beneficiaries() {
  const [selectedBeneficiary, setSelectedBeneficiary] = useState(null);
  const [filterStatus, setFilterStatus] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredBeneficiaries = mockBeneficiaries.filter((b) => {
    const statusMatch = filterStatus === "all" || b.status === filterStatus;
    const searchMatch =
      b.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.organization.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.medicineReceived.toLowerCase().includes(searchTerm.toLowerCase());
    return statusMatch && searchMatch;
  });

  const deliveredCount = mockBeneficiaries.filter(
    (b) => b.status === "Delivered"
  ).length;
  const pendingCount = mockBeneficiaries.filter(
    (b) => b.status === "Pending Delivery"
  ).length;
  const totalBeneficiaries = mockBeneficiaries.length;

  const getStatusColor = (status) => {
    switch (status) {
      case "Delivered":
        return "bg-green-100 text-green-700 border-green-300";
      case "Pending Delivery":
        return "bg-yellow-100 text-yellow-700 border-yellow-300";
      default:
        return "bg-gray-100 text-gray-700 border-gray-300";
    }
  };

  return (
    <DashboardLayout>
      <div>
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            Beneficiaries Helped
          </h1>
          <p className="text-gray-600 mt-2">
            Track people who have received medicines through our platform
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-blue-500">
            <h3 className="text-gray-500 text-sm">Total Beneficiaries</h3>
            <h1 className="text-3xl font-bold mt-2 text-blue-600">
              {totalBeneficiaries}
            </h1>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-green-500">
            <h3 className="text-gray-500 text-sm">Delivered</h3>
            <h1 className="text-3xl font-bold mt-2 text-green-600">
              {deliveredCount}
            </h1>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-yellow-500">
            <h3 className="text-gray-500 text-sm">Pending Delivery</h3>
            <h1 className="text-3xl font-bold mt-2 text-yellow-600">
              {pendingCount}
            </h1>
          </div>
        </div>

        {/* Filter and Search */}
        <div className="bg-white rounded-2xl shadow-md p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Search */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Search
              </label>
              <input
                type="text"
                placeholder="Search by name, organization, or medicine..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            {/* Filter Status */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Filter by Status
              </label>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                <option value="all">All Status</option>
                <option value="Delivered">Delivered</option>
                <option value="Pending Delivery">Pending Delivery</option>
              </select>
            </div>
          </div>
        </div>

        {/* Beneficiaries Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBeneficiaries.map((beneficiary) => (
            <div
              key={beneficiary.id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition border border-gray-100 overflow-hidden cursor-pointer"
              onClick={() => setSelectedBeneficiary(beneficiary)}
            >
              {/* Card Background */}
              <div className="bg-gradient-to-br from-pink-50 to-red-50 p-6 pb-4">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-pink-200 rounded-full">
                      <Heart size={24} className="text-pink-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800 text-lg">
                        {beneficiary.name}
                      </h3>
                      <p className="text-xs text-gray-600">
                        Age: {beneficiary.age} years
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Status Badge */}
                <div className="mb-4">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(
                      beneficiary.status
                    )}`}
                  >
                    {beneficiary.status}
                  </span>
                </div>

                {/* Details */}
                <div className="space-y-4 mb-6">
                  <div className="flex items-start gap-3">
                    <Building2 size={18} className="text-blue-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-xs text-gray-600">Organization</p>
                      <p className="font-semibold text-gray-800 text-sm">
                        {beneficiary.organization}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Pill size={18} className="text-green-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-xs text-gray-600">Medicine Received</p>
                      <p className="font-semibold text-gray-800 text-sm">
                        {beneficiary.medicineReceived}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        Qty: {beneficiary.medicineQuantity}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Calendar size={18} className="text-orange-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-xs text-gray-600">Date Received</p>
                      <p className="font-semibold text-gray-800 text-sm">
                        {beneficiary.dateReceived}
                      </p>
                    </div>
                  </div>

                  <div className="bg-blue-50 p-3 rounded-lg">
                    <p className="text-xs text-gray-600">Condition</p>
                    <p className="font-semibold text-gray-800 text-sm">
                      {beneficiary.condition}
                    </p>
                  </div>
                </div>

                <button className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition font-semibold text-sm">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredBeneficiaries.length === 0 && (
          <div className="text-center py-12 bg-white rounded-2xl shadow-md">
            <Heart size={48} className="mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500 text-lg">No beneficiaries found</p>
          </div>
        )}
      </div>

      {/* Details Modal */}
      {selectedBeneficiary && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-screen overflow-y-auto p-8">
            {/* Close Button */}
            <button
              onClick={() => setSelectedBeneficiary(null)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-2xl"
            >
              ✕
            </button>

            {/* Header */}
            <div className="flex items-center gap-4 mb-6">
              <div className="p-4 bg-pink-100 rounded-full">
                <Heart size={32} className="text-pink-600" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-gray-800">
                  {selectedBeneficiary.name}
                </h2>
                <p className="text-gray-600">Age: {selectedBeneficiary.age} years old</p>
              </div>
            </div>

            {/* Status */}
            <div className="mb-6">
              <span
                className={`inline-block px-4 py-2 rounded-full text-sm font-bold border ${getStatusColor(
                  selectedBeneficiary.status
                )}`}
              >
                {selectedBeneficiary.status}
              </span>
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600 mb-2">Organization/Hospital</p>
                <p className="font-bold text-gray-800">
                  {selectedBeneficiary.organization}
                </p>
              </div>

              <div className="bg-green-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600 mb-2">Condition</p>
                <p className="font-bold text-gray-800">
                  {selectedBeneficiary.condition}
                </p>
              </div>

              <div className="bg-orange-50 p-4 rounded-lg col-span-2">
                <p className="text-sm text-gray-600 mb-2">Medicine Received</p>
                <p className="font-bold text-gray-800 text-lg">
                  {selectedBeneficiary.medicineReceived}
                </p>
                <p className="text-sm text-gray-600 mt-2">
                  Quantity: {selectedBeneficiary.medicineQuantity}
                </p>
              </div>

              <div className="bg-purple-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600 mb-2">Date Received</p>
                <p className="font-bold text-gray-800">
                  {selectedBeneficiary.dateReceived}
                </p>
              </div>

              <div className="bg-pink-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600 mb-2">Status</p>
                <p className="font-bold text-gray-800">
                  {selectedBeneficiary.status}
                </p>
              </div>
            </div>

            {/* Summary */}
            <div className="bg-gray-50 p-6 rounded-lg mb-6">
              <h3 className="font-bold text-gray-800 mb-3">Impact Summary</h3>
              <p className="text-gray-700 leading-relaxed">
                {selectedBeneficiary.name} received {selectedBeneficiary.medicineQuantity} of {selectedBeneficiary.medicineReceived} from {selectedBeneficiary.organization} on {selectedBeneficiary.dateReceived}. The medicine has been provided to help with their {selectedBeneficiary.condition.toLowerCase()}.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button
                onClick={() => setSelectedBeneficiary(null)}
                className="flex-1 bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 transition font-semibold"
              >
                Print Details
              </button>
              <button
                onClick={() => setSelectedBeneficiary(null)}
                className="flex-1 bg-gray-300 text-gray-800 px-4 py-3 rounded-lg hover:bg-gray-400 transition font-semibold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}

export default Beneficiaries;
