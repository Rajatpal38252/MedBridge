import { useState } from "react";
import { Pill, Calendar, Package } from "lucide-react";

function DonateForm() {

const [medicine, setMedicine] = useState({
  name: "",
  quantity: "",
  category: "",
  expiry: "",
  description: "",
  image: null,
  state: "",
  city: ""
});


  const handleChange = (e) => {
    setMedicine({
      ...medicine,
      [e.target.name]: e.target.value
    });
  };
   
  const handleImageChange = (e) => {
  setMedicine({
    ...medicine,
    image: e.target.files[0]
  });
};

  const handleSubmit = (e) => {
  e.preventDefault();

  const oldDonations =
    JSON.parse(localStorage.getItem("donations")) || [];

  const newDonation = {
    ...medicine,
    status: "Pending Verification",
    id: Date.now()
  };

  localStorage.setItem(
    "donations",
    JSON.stringify([...oldDonations, newDonation])
  );

  alert("Medicine Donation Submitted Successfully!");

  setMedicine({
    name: "",
    quantity: "",
    category: "",
    expiry: "",
    description: "",
    image: null,
    state: "",
    city: ""
  });
};


  return (
    <div className="bg-white rounded-2xl shadow-md p-8">

      <h2 className="text-3xl font-bold text-gray-800 mb-2">
        Donate Medicine
      </h2>

      <p className="text-gray-600 mb-8">
        Help patients by donating unused medicines.
      </p>


      <form 
        onSubmit={handleSubmit}
        className="space-y-5"
      >


        <div>
          <label className="font-semibold">
            Medicine Name
          </label>

          <div className="relative mt-2">
            <Pill className="absolute left-3 top-3 text-gray-400"/>

            <input
              name="name"
              value={medicine.name}
              onChange={handleChange}
              placeholder="Example: Paracetamol 500mg"
              className="w-full border rounded-xl p-3 pl-10"
            />

          </div>
        </div>



        <div>
          <label className="font-semibold">
            Quantity
          </label>

          <div className="relative mt-2">

            <Package className="absolute left-3 top-3 text-gray-400"/>

            <input
              name="quantity"
              value={medicine.quantity}
              onChange={handleChange}
              placeholder="Example: 10 strips"
              className="w-full border rounded-xl p-3 pl-10"
            />

          </div>

        </div>

        <div>
  <label className="font-semibold">
    Medicine Category
  </label>

  <select
    name="category"
    value={medicine.category}
    onChange={handleChange}
    className="w-full border rounded-xl p-3 mt-2"
  >

    <option value="">
      Select Category
    </option>

    <option value="Tablet">
      Tablet
    </option>

    <option value="Capsule">
      Capsule
    </option>

    <option value="Syrup">
      Syrup
    </option>

    <option value="Injection">
      Injection
    </option>

    <option value="Other">
      Other
    </option>

  </select>

</div>

        <div>
          <label className="font-semibold">
            Expiry Date
          </label>

          <div className="relative mt-2">

          <Calendar className="absolute left-3 top-3 text-gray-400"/>

          <input
            type="date"
            name="expiry"
            value={medicine.expiry}
            onChange={handleChange}
            className="w-full border rounded-xl p-3 pl-10"
          />

          </div>

        </div>

        <div>

  <label className="font-semibold">
    Medicine Image
  </label>

  <input
    type="file"
    accept="image/*"
    onChange={handleImageChange}
    className="w-full border rounded-xl p-3 mt-2"
  />

  <p className="text-sm text-gray-500 mt-2">
    Upload medicine photo showing name and expiry date.
  </p>

</div>
    
    <div>

<label className="font-semibold">
  Donation Location
</label>

<select
  name="state"
  value={medicine.state}
  onChange={handleChange}
  className="w-full border rounded-xl p-3 mt-2"
>

<option value="">
Select State
</option>

<option value="Uttar Pradesh">
Uttar Pradesh
</option>

<option value="Delhi">
Delhi
</option>

<option value="Maharashtra">
Maharashtra
</option>

</select>


<select
  name="city"
  value={medicine.city}
  onChange={handleChange}
  className="w-full border rounded-xl p-3 mt-3"
>

<option value="">
Select City
</option>

<option value="Ghaziabad">
Ghaziabad
</option>

<option value="Noida">
Noida
</option>

<option value="Delhi">
Delhi
</option>

</select>

</div>


        <div>

          <label className="font-semibold">
            Description
          </label>

          <textarea
            name="description"
            value={medicine.description}
            onChange={handleChange}
            placeholder="Add medicine details..."
            className="w-full border rounded-xl p-3 mt-2 h-28"
          />

        </div>



        <button
          className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700"
        >
          Submit Donation
        </button>


      </form>

    </div>
  );
}


export default DonateForm;