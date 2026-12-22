import StatsCard from "./StatsCard";
import { mockDonations } from "../../data/mockDonations";
import { mockMedicines } from "../../data/mockMedicines";
import { mockRequests } from "../../data/mockRequests";

function DashboardCards() {
  const stats = [
    {
      title: "Medicines Donated",
      value: mockDonations.length.toString(),
      color: "text-blue-600",
    },
    {
      title: "Requests Made",
      value: mockRequests.length.toString(),
      color: "text-green-600",
    },
    {
      title: "Patients Helped",
      value: Math.min(mockRequests.length + 4, 24).toString(),
      color: "text-orange-600",
    },
    {
      title: "Available Medicines",
      value: mockMedicines.filter((item) => item.status === "Verified").length.toString(),
      color: "text-purple-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => (
        <StatsCard
          key={stat.title}
          title={stat.title}
          value={stat.value}
          color={stat.color}
        />
      ))}
    </div>
  );
}

export default DashboardCards;