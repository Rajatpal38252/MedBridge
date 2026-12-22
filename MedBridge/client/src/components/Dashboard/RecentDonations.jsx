import { mockDonations } from "../../data/mockDonations";

function RecentDonations() {
  const donations = mockDonations.slice(0, 3).map((item) => ({
    ...item,
    medicine: item.name,
  }));

  return (
    <div className="bg-white rounded-2xl shadow-md p-6">
      <h2 className="text-2xl font-bold mb-5">Recent Donations</h2>

      <table className="w-full">
        <thead>
          <tr className="text-left border-b">
            <th className="pb-3">Medicine</th>
            <th className="pb-3">Status</th>
            <th className="pb-3">Expiry</th>
            <th className="pb-3">Action</th>
          </tr>
        </thead>

        <tbody>
          {donations.map((item) => (
            <tr key={item.id} className="border-b last:border-none">
              <td className="py-4">{item.medicine}</td>

              <td>
                <span
                  className={`px-3 py-1 rounded-full text-sm ${
                    item.status === "Available"
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {item.status}
                </span>
              </td>

              <td>{item.expiry}</td>

              <td>
                <button className="text-blue-600 hover:underline">View</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default RecentDonations;