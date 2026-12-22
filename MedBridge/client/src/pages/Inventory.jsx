import { useState } from "react";
import DashboardLayout from "../Layouts/DashboardLayout";
import { mockInventoryData } from "../data/mockInventoryData";
import { Package, AlertCircle, Calendar } from "lucide-react";

function Inventory() {
  const [viewType, setViewType] = useState("table"); // table or cards
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("name");

  const categories = [
    "all",
    ...new Set(mockInventoryData.map((item) => item.category)),
  ];

  const filteredData = mockInventoryData.filter(
    (item) => selectedCategory === "all" || item.category === selectedCategory
  );

  const sortedData = [...filteredData].sort((a, b) => {
    if (sortBy === "name")
      return a.medicineName.localeCompare(b.medicineName);
    if (sortBy === "quantity") return b.quantity - a.quantity;
    if (sortBy === "expiry") return new Date(a.expiryDate) - new Date(b.expiryDate);
    return 0;
  });

  const totalMedicines = mockInventoryData.length;
  const totalUnits = mockInventoryData.reduce((acc, item) => acc + item.quantity, 0);
  const expiringSoon = mockInventoryData.filter((item) => {
    const daysUntilExpiry = Math.floor(
      (new Date(item.expiryDate) - new Date()) / (1000 * 60 * 60 * 24)
    );
    return daysUntilExpiry <= 30 && daysUntilExpiry > 0;
  }).length;

  const getStorageStatusColor = (status) => {
    switch (status) {
      case "Excellent":
        return "bg-green-100 text-green-700 border-green-300";
      case "Good":
        return "bg-blue-100 text-blue-700 border-blue-300";
      case "Fair":
        return "bg-yellow-100 text-yellow-700 border-yellow-300";
      default:
        return "bg-gray-100 text-gray-700 border-gray-300";
    }
  };

  const getDaysUntilExpiry = (expiryDate) => {
    const days = Math.floor(
      (new Date(expiryDate) - new Date()) / (1000 * 60 * 60 * 24)
    );
    return days;
  };

  return (
    <DashboardLayout>
      <div>
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            Inventory Management
          </h1>
          <p className="text-gray-600 mt-2">
            Track and manage your medicine inventory and storage
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-blue-500">
            <h3 className="text-gray-500 text-sm">Total Medicines</h3>
            <h1 className="text-3xl font-bold mt-2 text-blue-600">
              {totalMedicines}
            </h1>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-green-500">
            <h3 className="text-gray-500 text-sm">Total Units</h3>
            <h1 className="text-3xl font-bold mt-2 text-green-600">
              {totalUnits}
            </h1>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-red-500">
            <h3 className="text-gray-500 text-sm">Expiring Soon</h3>
            <h1 className="text-3xl font-bold mt-2 text-red-600">
              {expiringSoon}
            </h1>
          </div>
        </div>

        {/* Controls */}
        <div className="bg-white rounded-2xl shadow-md p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            {/* View Type Toggle */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                View Type
              </label>
              <div className="flex gap-2">
                <button
                  onClick={() => setViewType("table")}
                  className={`flex-1 px-4 py-2 rounded-lg transition font-semibold ${
                    viewType === "table"
                      ? "bg-blue-600 text-white"
                      : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                  }`}
                >
                  Table
                </button>
                <button
                  onClick={() => setViewType("cards")}
                  className={`flex-1 px-4 py-2 rounded-lg transition font-semibold ${
                    viewType === "cards"
                      ? "bg-blue-600 text-white"
                      : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                  }`}
                >
                  Cards
                </button>
              </div>
            </div>

            {/* Category Filter */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Category
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat === "all" ? "All Categories" : cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort By */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Sort By
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                <option value="name">Medicine Name</option>
                <option value="quantity">Quantity</option>
                <option value="expiry">Expiry Date</option>
              </select>
            </div>
          </div>
        </div>

        {/* Table View */}
        {viewType === "table" && (
          <div className="bg-white rounded-2xl shadow-md overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-100 border-b border-gray-300">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-700">
                    Medicine Name
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-700">
                    Quantity
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-700">
                    Expiry Date
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-700">
                    Storage Status
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-700">
                    Category
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-700">
                    Location
                  </th>
                </tr>
              </thead>
              <tbody>
                {sortedData.map((item, index) => (
                  <tr
                    key={item.id}
                    className={`border-b border-gray-200 hover:bg-gray-50 transition ${
                      index % 2 === 0 ? "bg-white" : "bg-gray-50"
                    }`}
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Package size={18} className="text-blue-600" />
                        <span className="font-semibold text-gray-800">
                          {item.medicineName}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-700 font-semibold">
                      {item.quantity} {item.unit}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-gray-700">
                        <Calendar size={16} className="text-orange-600" />
                        <span>{item.expiryDate}</span>
                        {getDaysUntilExpiry(item.expiryDate) <= 30 && (
                          <AlertCircle
                            size={16}
                            className="text-red-600 ml-2"
                          />
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold border ${getStorageStatusColor(
                          item.storageStatus
                        )}`}
                      >
                        {item.storageStatus}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-700 font-semibold">
                      {item.category}
                    </td>
                    <td className="px-6 py-4 text-gray-700">
                      {item.location}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Cards View */}
        {viewType === "cards" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedData.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl shadow-md hover:shadow-lg transition border border-gray-100 p-6"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-2 flex-1">
                    <div className="p-3 bg-blue-100 rounded-lg">
                      <Package size={20} className="text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800 text-sm">
                        {item.medicineName}
                      </h3>
                      <p className="text-xs text-gray-500">{item.category}</p>
                    </div>
                  </div>
                </div>

                {/* Details */}
                <div className="space-y-3 mb-4">
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <p className="text-xs text-gray-600">Quantity</p>
                    <p className="font-bold text-gray-800">
                      {item.quantity} {item.unit}
                    </p>
                  </div>

                  <div className="bg-orange-50 p-3 rounded-lg">
                    <p className="text-xs text-gray-600">Expiry Date</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Calendar size={14} className="text-orange-600" />
                      <span className="font-bold text-orange-700">
                        {item.expiryDate}
                      </span>
                      {getDaysUntilExpiry(item.expiryDate) <= 30 && (
                        <span className="ml-2 text-red-600 font-bold text-xs">
                          Expiring!
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <p className="text-xs text-gray-600">Storage</p>
                      <span
                        className={`inline-block px-2 py-1 mt-2 rounded text-xs font-bold border ${getStorageStatusColor(
                          item.storageStatus
                        )}`}
                      >
                        {item.storageStatus}
                      </span>
                    </div>

                    <div className="bg-gray-50 p-3 rounded-lg">
                      <p className="text-xs text-gray-600">Location</p>
                      <p className="font-bold text-gray-800 text-sm">
                        {item.location}
                      </p>
                    </div>
                  </div>

                  <div className="bg-green-50 p-3 rounded-lg">
                    <p className="text-xs text-gray-600">Received Date</p>
                    <p className="font-bold text-green-700">
                      {item.receivedDate}
                    </p>
                  </div>
                </div>

                <button className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition font-semibold">
                  Edit Details
                </button>
              </div>
            ))}
          </div>
        )}

        {sortedData.length === 0 && (
          <div className="text-center py-12 bg-white rounded-2xl shadow-md">
            <p className="text-gray-500 text-lg">No medicines found</p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

export default Inventory;
