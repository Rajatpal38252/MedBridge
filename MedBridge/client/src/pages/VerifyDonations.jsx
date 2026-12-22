import { useState } from "react";
import DashboardLayout from "../Layouts/DashboardLayout";
import { mockPendingVerifications } from "../data/mockPendingVerifications";
import {
  CheckCircle,
  XCircle,
  Eye,
  Pill,
  User,
  Calendar,
} from "lucide-react";

function VerifyDonations() {
  const [donations, setDonations] = useState(mockPendingVerifications);
  const [selectedDonation, setSelectedDonation] = useState(null);
  const [filterStatus, setFilterStatus] = useState("all");

  const handleAccept = (id) => {
    setDonations(
      donations.map((d) =>
        d.id === id ? { ...d, status: "Accepted" } : d
      )
    );
  };

  const handleReject = (id) => {
    setDonations(
      donations.map((d) =>
        d.id === id ? { ...d, status: "Rejected" } : d
      )
    );
  };

  const filteredDonations =
    filterStatus === "all"
      ? donations
      : donations.filter((d) => d.status === filterStatus);

  const pendingCount = donations.filter((d) => d.status === "Pending").length;
  const acceptedCount = donations.filter((d) => d.status === "Accepted").length;
  const rejectedCount = donations.filter((d) => d.status === "Rejected").length;

  return (
    <DashboardLayout>
      <div>
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            Verify Donations
          </h1>
          <p className="text-gray-600 mt-2">
            Review and verify pending medicine donations using AI verification
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-yellow-500">
            <h3 className="text-gray-500 text-sm">Pending</h3>
            <h1 className="text-3xl font-bold mt-2 text-yellow-600">
              {pendingCount}
            </h1>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-green-500">
            <h3 className="text-gray-500 text-sm">Accepted</h3>
            <h1 className="text-3xl font-bold mt-2 text-green-600">
              {acceptedCount}
            </h1>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-red-500">
            <h3 className="text-gray-500 text-sm">Rejected</h3>
            <h1 className="text-3xl font-bold mt-2 text-red-600">
              {rejectedCount}
            </h1>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="flex gap-3 mb-6 flex-wrap">
          <button
            onClick={() => setFilterStatus("all")}
            className={`px-4 py-2 rounded-lg font-semibold transition ${
              filterStatus === "all"
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilterStatus("Pending")}
            className={`px-4 py-2 rounded-lg font-semibold transition ${
              filterStatus === "Pending"
                ? "bg-yellow-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            Pending
          </button>
          <button
            onClick={() => setFilterStatus("Accepted")}
            className={`px-4 py-2 rounded-lg font-semibold transition ${
              filterStatus === "Accepted"
                ? "bg-green-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            Accepted
          </button>
          <button
            onClick={() => setFilterStatus("Rejected")}
            className={`px-4 py-2 rounded-lg font-semibold transition ${
              filterStatus === "Rejected"
                ? "bg-red-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            Rejected
          </button>
        </div>

        {/* Donations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {filteredDonations.map((donation) => (
            <div
              key={donation.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition border border-gray-100"
            >
              {/* Medicine Image */}
              <div className="relative w-full h-40 bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center">
                <div className="text-6xl text-blue-300">
                  <Pill />
                </div>
                <div className="absolute top-3 right-3">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${
                      donation.status === "Pending"
                        ? "bg-yellow-100 text-yellow-700"
                        : donation.status === "Accepted"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {donation.status}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Medicine Name */}
                <h2 className="text-xl font-bold text-gray-800 mb-2">
                  {donation.medicineName}
                </h2>

                <p className="text-sm text-gray-600 mb-4">
                  {donation.description}
                </p>

                {/* Details */}
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-2 text-gray-700">
                    <User size={16} className="text-blue-600" />
                    <span className="text-sm">
                      <strong>Donor:</strong> {donation.donor}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-gray-700">
                    <Calendar size={16} className="text-blue-600" />
                    <span className="text-sm">
                      <strong>Uploaded:</strong> {donation.uploadDate}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-gray-700">
                    <Calendar size={16} className="text-red-600" />
                    <span className="text-sm">
                      <strong>Expiry:</strong> {donation.expiryDate}
                    </span>
                  </div>

                  <div className="bg-blue-50 p-3 rounded-lg">
                    <p className="text-sm text-gray-600">
                      <strong>Quantity:</strong> {donation.quantity}
                    </p>
                    <p className="text-sm text-gray-600">
                      <strong>Category:</strong> {donation.category}
                    </p>
                  </div>
                </div>

                {/* AI Score */}
                <div className="mb-6 bg-gradient-to-r from-purple-50 to-blue-50 p-4 rounded-lg">
                  <p className="text-xs text-gray-600 mb-2">
                    AI Verification Score
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="flex-1">
                      <div className="w-full bg-gray-300 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${
                            donation.aiScore >= 90
                              ? "bg-green-500"
                              : donation.aiScore >= 85
                              ? "bg-yellow-500"
                              : "bg-orange-500"
                          }`}
                          style={{ width: `${donation.aiScore}%` }}
                        ></div>
                      </div>
                    </div>
                    <span className="text-2xl font-bold text-purple-600">
                      {donation.aiScore}%
                    </span>
                  </div>
                </div>

                {/* Action Buttons */}
                {donation.status === "Pending" ? (
                  <div className="grid grid-cols-3 gap-3">
                    <button
                      onClick={() => handleAccept(donation.id)}
                      className="flex items-center justify-center gap-1 bg-green-600 text-white px-3 py-2 rounded-lg hover:bg-green-700 transition font-semibold text-sm"
                    >
                      <CheckCircle size={16} />
                      Accept
                    </button>

                    <button
                      onClick={() => handleReject(donation.id)}
                      className="flex items-center justify-center gap-1 bg-red-600 text-white px-3 py-2 rounded-lg hover:bg-red-700 transition font-semibold text-sm"
                    >
                      <XCircle size={16} />
                      Reject
                    </button>

                    <button
                      onClick={() => setSelectedDonation(donation)}
                      className="flex items-center justify-center gap-1 bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition font-semibold text-sm"
                    >
                      <Eye size={16} />
                      View
                    </button>
                  </div>
                ) : (
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <p className="text-sm font-semibold text-gray-600">
                      {donation.status === "Accepted"
                        ? "✓ Verified and Accepted"
                        : "✗ Rejected"}
                    </p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {filteredDonations.length === 0 && (
          <div className="text-center py-12 bg-white rounded-2xl shadow-md">
            <p className="text-gray-500 text-lg">
              No {filterStatus !== "all" ? filterStatus.toLowerCase() : ""} donations
              found
            </p>
          </div>
        )}
      </div>

      {/* Details Modal */}
      {selectedDonation && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-96 overflow-y-auto p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              {selectedDonation.medicineName}
            </h2>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">Donor</p>
                <p className="font-bold text-gray-800">{selectedDonation.donor}</p>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">Category</p>
                <p className="font-bold text-gray-800">
                  {selectedDonation.category}
                </p>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">Quantity</p>
                <p className="font-bold text-gray-800">
                  {selectedDonation.quantity}
                </p>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">Upload Date</p>
                <p className="font-bold text-gray-800">
                  {selectedDonation.uploadDate}
                </p>
              </div>

              <div className="bg-red-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">Expiry Date</p>
                <p className="font-bold text-red-700">
                  {selectedDonation.expiryDate}
                </p>
              </div>

              <div className="bg-purple-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">AI Score</p>
                <p className="font-bold text-purple-700">
                  {selectedDonation.aiScore}%
                </p>
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg mb-6">
              <p className="text-sm text-gray-600">Description</p>
              <p className="text-gray-800">{selectedDonation.description}</p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  handleAccept(selectedDonation.id);
                  setSelectedDonation(null);
                }}
                className="flex-1 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition font-semibold"
              >
                Accept
              </button>

              <button
                onClick={() => {
                  handleReject(selectedDonation.id);
                  setSelectedDonation(null);
                }}
                className="flex-1 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition font-semibold"
              >
                Reject
              </button>

              <button
                onClick={() => setSelectedDonation(null)}
                className="flex-1 bg-gray-300 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-400 transition font-semibold"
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

export default VerifyDonations;
