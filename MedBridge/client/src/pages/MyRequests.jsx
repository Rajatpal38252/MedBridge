import DashboardLayout from "../Layouts/DashboardLayout";
import { mockRequests } from "../data/mockRequests";

function MyRequests() {
  return (
    <DashboardLayout>
      <div className="space-y-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">My Requests</h1>
          <p className="text-gray-600 mt-1">Track your medicine requests here.</p>
        </div>

        <div className="space-y-4">
          {mockRequests.map((request) => (
            <div
              key={request.id}
              className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100"
            >
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-gray-800">{request.name}</h2>
                  <p className="text-sm text-gray-500">Requested by {request.requester}</p>
                </div>

                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                    request.status === "Accepted"
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {request.status}
                </span>
              </div>

              <div className="mt-4 grid gap-3 md:grid-cols-3">
                <div className="bg-blue-50 p-3 rounded-xl">
                  <p className="text-xs uppercase text-gray-500">Category</p>
                  <p className="font-semibold text-gray-800">{request.category}</p>
                </div>
                <div className="bg-blue-50 p-3 rounded-xl">
                  <p className="text-xs uppercase text-gray-500">Quantity</p>
                  <p className="font-semibold text-gray-800">{request.quantity}</p>
                </div>
                <div className="bg-blue-50 p-3 rounded-xl">
                  <p className="text-xs uppercase text-gray-500">Location</p>
                  <p className="font-semibold text-gray-800">{request.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}

export default MyRequests;
