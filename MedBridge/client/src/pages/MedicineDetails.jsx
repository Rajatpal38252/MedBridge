import { useLocation, useNavigate } from "react-router-dom";
import { CheckCircle2, Package, Calendar, MapPin, ShieldCheck, Box } from "lucide-react";
import DashboardLayout from "../Layouts/DashboardLayout";
import { buildMedicine, defaultMedicineImage } from "../data/mockMedicines";

function MedicineDetails() {
  const navigate = useNavigate();
  const location = useLocation();

  const medicine = buildMedicine(location.state?.medicine || {});

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Medicine Details</h1>
          <p className="text-gray-600 mt-1">Review full information before requesting this medicine.</p>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="md:flex">
            <div className="md:w-2/5">
              <img
                src={medicine.image || defaultMedicineImage}
                alt={medicine.name}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="md:w-3/5 p-6 lg:p-8">
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="text-2xl font-bold text-gray-800">{medicine.name}</h2>
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-2">
                  <CheckCircle2 size={16} />
                  {medicine.status}
                </span>
              </div>

              <p className="text-sm text-blue-600 font-semibold mt-2">{medicine.genericName}</p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="bg-blue-50 rounded-xl p-4">
                  <p className="text-sm text-gray-500">Category</p>
                  <p className="font-semibold text-gray-800">{medicine.category}</p>
                </div>
                <div className="bg-blue-50 rounded-xl p-4">
                  <p className="text-sm text-gray-500">Manufacturer</p>
                  <p className="font-semibold text-gray-800">{medicine.manufacturer}</p>
                </div>
                <div className="bg-blue-50 rounded-xl p-4">
                  <p className="flex items-center gap-2 text-sm text-gray-500">
                    <Package size={16} /> Quantity Available
                  </p>
                  <p className="font-semibold text-gray-800">{medicine.quantity}</p>
                </div>
                <div className="bg-blue-50 rounded-xl p-4">
                  <p className="flex items-center gap-2 text-sm text-gray-500">
                    <Calendar size={16} /> Expiry Date
                  </p>
                  <p className="font-semibold text-gray-800">{medicine.expiry}</p>
                </div>
                <div className="bg-blue-50 rounded-xl p-4">
                  <p className="text-sm text-gray-500">Batch Number</p>
                  <p className="font-semibold text-gray-800">{medicine.batchNumber}</p>
                </div>
                <div className="bg-blue-50 rounded-xl p-4">
                  <p className="flex items-center gap-2 text-sm text-gray-500">
                    <MapPin size={16} /> Donor Location
                  </p>
                  <p className="font-semibold text-gray-800">{medicine.location}</p>
                </div>
              </div>

              <div className="mt-6 space-y-3 text-sm text-gray-700">
                <div>
                  <p className="font-semibold text-gray-800">Storage Instructions</p>
                  <p>{medicine.storageInstructions}</p>
                </div>
                <div>
                  <p className="font-semibold text-gray-800">Description</p>
                  <p>{medicine.description}</p>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <p className="font-semibold text-gray-800">Donor Name</p>
                    <p>{medicine.donorName}</p>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">Donor City & State</p>
                    <p>{medicine.donorCity}, {medicine.donorState}</p>
                  </div>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="flex items-center gap-2 text-green-700 font-semibold">
                    <ShieldCheck size={16} />
                    Verification Status: {medicine.status}
                  </div>
                  <div className="flex items-center gap-2 text-gray-700 font-semibold">
                    <Box size={16} />
                    Medicine Condition: {medicine.condition}
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  onClick={() => navigate("/request-medicine", { state: { medicine } })}
                  className="bg-blue-600 text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-blue-700"
                >
                  Request Medicine
                </button>
                <button
                  onClick={() => navigate("/find-medicine")}
                  className="border border-gray-300 text-gray-700 px-5 py-2.5 rounded-xl font-semibold hover:bg-gray-50"
                >
                  Back to Search
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default MedicineDetails;
