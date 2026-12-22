import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Pill, Package, Calendar, MapPin } from "lucide-react";
import DashboardLayout from "../Layouts/DashboardLayout";
import { mockMedicines, defaultMedicineImage, buildMedicine } from "../data/mockMedicines";

const sampleMedicines = mockMedicines;

function FindMedicine() {
  const navigate = useNavigate();
  const [medicineName, setMedicineName] = useState("");
  const [state, setState] = useState("");
  const [city, setCity] = useState("");

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Find Medicine</h1>
          <p className="text-gray-600 mt-1">
            Search nearby medicine donations and request what you need.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
          <div className="grid gap-4 md:grid-cols-4">
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Medicine Name
              </label>
              <div className="relative">
                <Pill className="absolute left-3 top-3 text-gray-400" size={18} />
                <input
                  type="text"
                  value={medicineName}
                  onChange={(e) => setMedicineName(e.target.value)}
                  placeholder="Search medicine"
                  className="w-full border border-gray-200 rounded-xl p-3 pl-10"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                State
              </label>
              <select
                value={state}
                onChange={(e) => setState(e.target.value)}
                className="w-full border border-gray-200 rounded-xl p-3"
              >
                <option value="">Select State</option>
                <option value="Uttar Pradesh">Uttar Pradesh</option>
                <option value="Delhi">Delhi</option>
                <option value="Maharashtra">Maharashtra</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                City
              </label>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full border border-gray-200 rounded-xl p-3"
              >
                <option value="">Select City</option>
                <option value="Ghaziabad">Ghaziabad</option>
                <option value="Noida">Noida</option>
                <option value="Delhi">Delhi</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Pune">Pune</option>
              </select>
            </div>
          </div>

          <div className="mt-5">
            <button className="flex items-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-xl font-semibold hover:bg-blue-700">
              <Search size={18} />
              Search Medicines
            </button>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {sampleMedicines.map((item) => (
            <div
              key={item.id}
              onClick={() =>
                navigate("/medicine-details", {
                  state: { medicine: buildMedicine(item) },
                })
              }
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition cursor-pointer"
            >
              <div className="mb-4 overflow-hidden rounded-xl">
                <img
                  src={item.image || defaultMedicineImage}
                  alt={item.name}
                  className="h-40 w-full object-cover"
                />
              </div>

              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-xl font-bold text-gray-800">{item.name}</h2>
                  <p className="text-sm text-blue-600 font-semibold mt-1">{item.category}</p>
                </div>
                <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold">
                  Available
                </span>
              </div>

              <div className="mt-5 space-y-3 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <Package size={16} className="text-gray-400" />
                  <span>Quantity Available: {item.quantity}</span>
                </div>

                <div className="flex items-center gap-2">
                  <Calendar size={16} className="text-gray-400" />
                  <span>Expiry Date: {item.expiry}</span>
                </div>

                <div className="flex items-center gap-2">
                  <MapPin size={16} className="text-gray-400" />
                  <span>Donor Location: {item.location}</span>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate("/request-medicine", {
                      state: { medicine: buildMedicine(item) },
                    });
                  }}
                  className="w-full bg-blue-600 text-white px-4 py-2.5 rounded-xl font-semibold hover:bg-blue-700"
                >
                  Request Medicine
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate("/medicine-details", {
                      state: { medicine: buildMedicine(item) },
                    });
                  }}
                  className="w-full border border-gray-300 text-gray-700 px-4 py-2.5 rounded-xl font-semibold hover:bg-gray-50"
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}

export default FindMedicine;
