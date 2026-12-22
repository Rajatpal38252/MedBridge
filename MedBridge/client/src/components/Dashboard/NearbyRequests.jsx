import { mockRequests } from "../../data/mockRequests";

function NearbyRequests() {
  const requests = mockRequests.slice(0, 3).map((request) => ({
    name: request.requester,
    medicine: request.name,
    distance: `${request.location} • ${request.urgency}`,
  }));

  return (
    <div className="bg-white rounded-2xl shadow-md p-6">
      <h2 className="text-2xl font-bold mb-5">Nearby Medicine Requests</h2>

      <div className="space-y-4">
        {requests.map((request, index) => (
          <div
            key={`${request.name}-${index}`}
            className="border rounded-xl p-4 flex justify-between items-center hover:bg-blue-50 transition"
          >
            <div>
              <h3 className="font-semibold text-gray-800">{request.name}</h3>

              <p className="text-gray-600 text-sm">Needs: {request.medicine}</p>

              <p className="text-xs text-gray-500 mt-1">📍 {request.distance}</p>
            </div>

            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
              Help Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default NearbyRequests;