import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { CheckCircle2, Upload, HeartHandshake } from "lucide-react";
import DashboardLayout from "../Layouts/DashboardLayout";

function RequestMedicine() {
  const navigate = useNavigate();
  const location = useLocation();
  const medicine = location.state?.medicine || {
    name: "Paracetamol 500mg",
    category: "Tablet",
    quantity: "10 strips",
    expiry: "2026-10-20",
    location: "Ghaziabad, Uttar Pradesh",
  };

  const [formData, setFormData] = useState({
    fullName: "",
    mobile: "",
    email: "",
    address: "",
    state: "",
    city: "",
    reason: "",
    file: null,
  });
  const [showSuccess, setShowSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowSuccess(true);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Request Medicine</h1>
          <p className="text-gray-600 mt-1">
            Submit a request for the medicine you need and we will notify the donor.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.4fr_0.8fr]">
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-4"
          >
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Patient Full Name
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter full name"
                  className="w-full border border-gray-200 rounded-xl p-3"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Mobile Number
                </label>
                <input
                  type="tel"
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleChange}
                  placeholder="Enter mobile number"
                  className="w-full border border-gray-200 rounded-xl p-3"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter email address"
                className="w-full border border-gray-200 rounded-xl p-3"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Delivery Address
              </label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Enter delivery address"
                className="w-full border border-gray-200 rounded-xl p-3 h-24"
                required
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  State
                </label>
                <select
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  className="w-full border border-gray-200 rounded-xl p-3"
                  required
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
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  className="w-full border border-gray-200 rounded-xl p-3"
                  required
                >
                  <option value="">Select City</option>
                  <option value="Ghaziabad">Ghaziabad</option>
                  <option value="Noida">Noida</option>
                  <option value="Delhi">Delhi</option>
                  <option value="Mumbai">Mumbai</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Prescription Upload
              </label>
              <label className="flex items-center justify-center gap-2 w-full border border-dashed border-gray-300 rounded-xl p-4 text-gray-600 cursor-pointer hover:bg-gray-50">
                <Upload size={18} />
                <span>Upload PDF, JPG, or PNG</span>
                <input
                  type="file"
                  name="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={handleChange}
                  className="hidden"
                />
              </label>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Reason for Request
              </label>
              <textarea
                name="reason"
                value={formData.reason}
                onChange={handleChange}
                placeholder="Briefly explain the medical need"
                className="w-full border border-gray-200 rounded-xl p-3 h-28"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white px-5 py-3 rounded-xl font-semibold hover:bg-blue-700"
            >
              Submit Request
            </button>
          </form>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 h-fit">
            <div className="flex items-center gap-2 text-blue-600 font-semibold">
              <HeartHandshake size={18} />
              Medicine Summary
            </div>

            <div className="mt-5 space-y-4 text-sm text-gray-600">
              <div>
                <p className="text-gray-500">Medicine Name</p>
                <p className="font-semibold text-gray-800">{medicine.name}</p>
              </div>
              <div>
                <p className="text-gray-500">Category</p>
                <p className="font-semibold text-gray-800">{medicine.category}</p>
              </div>
              <div>
                <p className="text-gray-500">Quantity Available</p>
                <p className="font-semibold text-gray-800">{medicine.quantity}</p>
              </div>
              <div>
                <p className="text-gray-500">Expiry Date</p>
                <p className="font-semibold text-gray-800">{medicine.expiry}</p>
              </div>
              <div>
                <p className="text-gray-500">Donor Location</p>
                <p className="font-semibold text-gray-800">{medicine.location}</p>
              </div>
            </div>
          </div>
        </div>

        {showSuccess && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
              <div className="flex justify-center">
                <CheckCircle2 className="text-green-500" size={56} />
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mt-4">
                Request Submitted
              </h2>
              <p className="text-gray-600 mt-2">
                Your medicine request has been sent successfully. The donor will be notified.
              </p>
              <button
                onClick={() => navigate("/find-medicine")}
                className="mt-6 bg-blue-600 text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-blue-700"
              >
                Back to Medicines
              </button>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

export default RequestMedicine;
