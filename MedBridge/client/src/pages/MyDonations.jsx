import { Pill } from "lucide-react";
import DashboardLayout from "../Layouts/DashboardLayout";
import { mockDonations } from "../data/mockDonations";

function MyDonations() {
  const donations = mockDonations;

  return (
    <DashboardLayout>
      <div className="min-h-screen bg-gray-100 p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">My Donations</h1>

        <div className="grid gap-6">
          {donations.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-2xl font-bold text-blue-600 flex items-center gap-2">
                    <Pill size={25} />
                    {item.name}
                  </h2>

                  <p className="text-gray-500 mt-1">Medicine Donation</p>
                </div>

                <span className="bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full text-sm font-semibold">
                  {item.status}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-5 mt-6">
                <div className="bg-blue-50 p-4 rounded-xl">
                  <p className="text-sm text-gray-500">Category</p>
                  <p className="font-bold">{item.category}</p>
                </div>

                <div className="bg-blue-50 p-4 rounded-xl">
                  <p className="text-sm text-gray-500">Quantity</p>
                  <p className="font-bold">{item.quantity}</p>
                </div>

                <div className="bg-blue-50 p-4 rounded-xl">
                  <p className="text-sm text-gray-500">Expiry Date</p>
                  <p className="font-bold">{item.expiry}</p>
                </div>

                <div className="bg-blue-50 p-4 rounded-xl">
                  <p className="text-sm text-gray-500">Location</p>
                  <p className="font-bold">
                    {item.city}, {item.state}
                  </p>
                </div>
              </div>

              <button className="mt-6 bg-blue-600 text-white px-5 py-2 rounded-xl hover:bg-blue-700">
                View Details
              </button>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}

export default MyDonations;