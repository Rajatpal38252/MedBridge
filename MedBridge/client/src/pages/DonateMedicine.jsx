import DonateForm from "../components/DonateMedicine/DonateForm";
import DashboardLayout from "../Layouts/DashboardLayout";

function DonateMedicine() {
  return (
    <DashboardLayout>
      <div className="bg-gray-100">
        <DonateForm />
      </div>
    </DashboardLayout>
  );
}

export default DonateMedicine;