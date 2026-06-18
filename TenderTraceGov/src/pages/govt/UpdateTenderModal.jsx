<<<<<<< HEAD
import React, { useState } from 'react'

const stateDistrictMap = {

  AndhraPradesh: [
    "Anantapur","Chittoor","East Godavari","Guntur","Krishna",
    "Kurnool","Nellore","Prakasam","Srikakulam","Visakhapatnam",
    "Vizianagaram","West Godavari","YSR Kadapa"
  ],

  ArunachalPradesh: [
    "Tawang","West Kameng","East Kameng","Papum Pare","Kurung Kumey",
    "Kra Daadi","Lower Subansiri","Upper Subansiri","West Siang",
    "East Siang","Siang","Upper Siang","Lower Siang","Lower Dibang Valley",
    "Dibang Valley","Anjaw","Lohit","Namsai","Changlang","Tirap","Longding"
  ],

  Assam: [
    "Baksa","Barpeta","Biswanath","Bongaigaon","Cachar","Charaideo",
    "Chirang","Darrang","Dhemaji","Dhubri","Dibrugarh","Dima Hasao",
    "Goalpara","Golaghat","Hailakandi","Hojai","Jorhat","Kamrup",
    "Kamrup Metropolitan","Karbi Anglong","Karimganj","Kokrajhar",
    "Lakhimpur","Majuli","Morigaon","Nagaon","Nalbari","Sivasagar",
    "Sonitpur","South Salmara","Tinsukia","Udalguri","West Karbi Anglong"
  ],

  Bihar: [
    "Araria","Arwal","Aurangabad","Banka","Begusarai","Bhagalpur","Bhojpur",
    "Buxar","Darbhanga","East Champaran","Gaya","Gopalganj","Jamui",
    "Jehanabad","Kaimur","Katihar","Khagaria","Kishanganj","Lakhisarai",
    "Madhepura","Madhubani","Munger","Muzaffarpur","Nalanda","Nawada",
    "Patna","Purnia","Rohtas","Saharsa","Samastipur","Saran","Sheikhpura",
    "Sheohar","Sitamarhi","Siwan","Supaul","Vaishali","West Champaran"
  ],

  Delhi: ["New Delhi","Central","North","South","East","West"],

  UttarPradesh: [
    "Lucknow","Kanpur","Ghaziabad","Noida","Varanasi","Agra","Meerut"
  ],

  Maharashtra: [
    "Mumbai","Pune","Nagpur","Nashik","Thane","Aurangabad","Solapur",
    "Kolhapur","Nanded","Sangli","Jalgaon","Latur"
  ]
}

const UpdateTenderModal = ({ isOpen, onClose, onSubmit }) => {

  const [loading, setLoading] = useState(false)
  const [selectedState, setSelectedState] = useState("")
  const [tenderId, setTenderId] = useState("")

  if (!isOpen) return null

  // GENERATE TENDER ID
  const handleGenerateId = async () => {
    try {

      const res = await fetch(
        "http://localhost:5000/api/tenders/generate-id"
      )

      const data = await res.json()

      if (res.ok) {
        setTenderId(data.tenderId)
      } else {
        alert("Failed to generate Tender ID ❌")
      }

    } catch (err) {
      console.log(err)
      alert("Server Error ❌")
    }
  }

  // CREATE TENDER
  const handleSubmit = async (e) => {

    e.preventDefault()

    if (!tenderId) {
      alert("Please generate Tender ID first")
      return
    }

    setLoading(true)

    const formData = new FormData(e.target)

    const payload = {
      id: tenderId,
      tenderName: formData.get("tenderName"),
      companyName: formData.get("companyName"),
      email: formData.get("email"),
      budget: Number(formData.get("budget")),
      timePeriod: Number(formData.get("timePeriod")),
      location: `${formData.get("state")} - ${formData.get("district")}`
    }

    try {

      const res = await fetch(
        "http://localhost:5000/api/tenders/create",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(payload)
        }
      )

      const result = await res.json()

      if (res.ok) {

        alert(
          `✅ Tender Created Successfully\n\n` +
          `Tender ID: ${result.tenderId}\n` +
          `Password: ${result.password}\n` +
          `PIN: ${result.pin}`
        )

        if (onSubmit) {
          onSubmit(result)
        }

        onClose()

      } else {

        alert(result.message || result.error || "Something went wrong ❌")

      }

    } catch (error) {

      console.log(error)
      alert("Server Error ❌")

    } finally {

      setLoading(false)

    }
  }

  return (

    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-3 overflow-y-auto">

      {/* Floating bubbles */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-cyan-400/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 right-10 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl"></div>
      <div className="absolute top-1/2 left-1/2 w-52 h-52 bg-sky-400/10 rounded-full blur-3xl"></div>

      <div className="relative bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl w-full max-w-3xl overflow-hidden border border-white/40">

        {/* HEADER */}
        <div className="px-5 py-4 bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 text-white flex items-center justify-between">

          <div>
            <h2 className="text-xl font-bold">
              Create Tender
            </h2>

            <p className="text-xs text-cyan-100 mt-1">
              Government Project Tender Creation
            </p>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition"
          >
=======
import React from 'react'

const UpdateTenderModal = ({ isOpen, onClose, onSubmit }) => {
  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newProject = {
      id: formData.get('id'),
      tenderName: formData.get('tenderName'),
      companyName: formData.get('companyName'),
      email: formData.get('email'),
      timePeriod: formData.get('timePeriod'),
      date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      budget: `₹ ${(parseInt(formData.get('budget')) / 10000000).toFixed(2)} Cr`,
      status: 'Pending',
      locationInfo: `${formData.get('locationFrom')} to ${formData.get('locationTo')}`
    };
    onSubmit(newProject);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="px-6 py-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center shrink-0">
          <h2 className="text-xl font-bold text-gray-800">Update Tender Details</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-red-500 transition-colors">
>>>>>>> b28897f4c6b1b26cffa89780bfce76cd73dfa619
            <i className="ri-close-line text-2xl"></i>
          </button>
        </div>
<<<<<<< HEAD

        {/* BODY */}
        <div className="max-h-[78vh] overflow-y-auto p-5">

          <form
            id="tenderForm"
            onSubmit={handleSubmit}
            className="space-y-5"
          >

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

              {/* Tender Name */}
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold mb-1 text-gray-700">
                  Tender Name
                </label>

                <input
                  type="text"
                  name="tenderName"
                  required
                  placeholder="Road Construction Project"
                  className="w-full bg-white border border-gray-200 rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-cyan-400 shadow-sm"
                />
              </div>

              {/* Company */}
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold mb-1 text-gray-700">
                  Company Name
                </label>

                <input
                  type="text"
                  name="companyName"
                  required
                  placeholder="ABC Infrastructure Ltd."
                  className="w-full bg-white border border-gray-200 rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-cyan-400 shadow-sm"
                />
              </div>

              {/* Tender ID */}
              <div className="md:col-span-2 flex gap-3 items-end">

                <div className="flex-1">
                  <label className="block text-sm font-semibold mb-1 text-gray-700">
                    Tender ID
                  </label>

                  <input
                    type="text"
                    value={tenderId}
                    readOnly
                    placeholder="Generate Tender ID"
                    className="w-full bg-gray-100 border border-gray-200 rounded-2xl px-4 py-3 outline-none font-semibold"
                  />
                </div>

                <button
                  type="button"
                  onClick={handleGenerateId}
                  className="px-5 py-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold hover:scale-105 transition shadow-lg"
                >
                  Generate
                </button>

=======
        
        <div className="p-6 overflow-y-auto">
          <form id="tenderForm" onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Tender Name / Project Title */}
              <div className="col-span-1 md:col-span-2">
                <label className="block text-sm font-semibold text-gray-700 mb-1">Tender Name / Project Title</label>
                <input type="text" name="tenderName" required className="w-full border border-gray-300 rounded-md px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-shadow" placeholder="e.g. Highway Expansion Phase III" />
              </div>

              {/* Company Name */}
              <div className="col-span-1 md:col-span-2">
                <label className="block text-sm font-semibold text-gray-700 mb-1">Company Name</label>
                <input type="text" name="companyName" required className="w-full border border-gray-300 rounded-md px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-shadow" placeholder="Enter contracting company name" />
              </div>

              {/* Unique ID */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Unique ID</label>
                <input type="text" name="id" required pattern="[A-Za-z0-9\-]+" title="Unique ID should only contain letters, numbers, and hyphens" className="w-full border border-gray-300 rounded-md px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-shadow" placeholder="Tender/Contract ID" />
>>>>>>> b28897f4c6b1b26cffa89780bfce76cd73dfa619
              </div>

              {/* Email */}
              <div>
<<<<<<< HEAD
                <label className="block text-sm font-semibold mb-1 text-gray-700">
                  Contractor Email
                </label>

                <input
                  type="email"
                  name="email"
                  required
                  placeholder="contractor@gmail.com"
                  className="w-full bg-white border border-gray-200 rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-cyan-400 shadow-sm"
                />
=======
                <label className="block text-sm font-semibold text-gray-700 mb-1">Email</label>
                <input type="email" name="email" required className="w-full border border-gray-300 rounded-md px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-shadow" placeholder="Contact email" />
>>>>>>> b28897f4c6b1b26cffa89780bfce76cd73dfa619
              </div>

              {/* Budget */}
              <div>
<<<<<<< HEAD
                <label className="block text-sm font-semibold mb-1 text-gray-700">
                  Budget (₹)
                </label>

                <input
                  type="number"
                  name="budget"
                  required
                  placeholder="5000000"
                  className="w-full bg-white border border-gray-200 rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-cyan-400 shadow-sm"
                />
              </div>

              {/* Time */}
              <div>
                <label className="block text-sm font-semibold mb-1 text-gray-700">
                  Time Period (Months)
                </label>

                <input
                  type="number"
                  name="timePeriod"
                  required
                  placeholder="12"
                  className="w-full bg-white border border-gray-200 rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-cyan-400 shadow-sm"
                />
              </div>

              {/* State */}
              <div>
                <label className="block text-sm font-semibold mb-1 text-gray-700">
                  State
                </label>

                <select
                  name="state"
                  required
                  value={selectedState}
                  onChange={(e) => setSelectedState(e.target.value)}
                  className="w-full bg-white border border-gray-200 rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-cyan-400 shadow-sm"
                >
                  <option value="">Select State</option>

                  {Object.keys(stateDistrictMap).map((state) => (
                    <option key={state} value={state}>
                      {state}
                    </option>
                  ))}
                </select>
              </div>

              {/* District */}
              <div>
                <label className="block text-sm font-semibold mb-1 text-gray-700">
                  District
                </label>

                <select
                  name="district"
                  required
                  disabled={!selectedState}
                  className="w-full bg-white border border-gray-200 rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-cyan-400 shadow-sm"
                >
                  <option value="">Select District</option>

                  {selectedState &&
                    stateDistrictMap[selectedState].map((district) => (
                      <option key={district} value={district}>
                        {district}
                      </option>
                    ))
                  }

                </select>
=======
                <label className="block text-sm font-semibold text-gray-700 mb-1">Location (From)</label>
                <div className="relative">
                  <select name="locationFrom" required className="w-full border border-gray-300 rounded-md px-4 py-2.5 appearance-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white transition-shadow">
                    <option value="">Select origin...</option>
                    <option value="Mumbai">Mumbai</option>
                    <option value="Delhi">Delhi</option>
                    <option value="Bangalore">Bangalore</option>
                    <option value="Chennai">Chennai</option>
                    <option value="Kolkata">Kolkata</option>
                  </select>
                  <i className="ri-arrow-down-s-line absolute right-3 top-3 text-gray-500 pointer-events-none"></i>
                </div>
>>>>>>> b28897f4c6b1b26cffa89780bfce76cd73dfa619
              </div>

            </div>
          </form>
        </div>

<<<<<<< HEAD
        {/* FOOTER */}
        <div className="px-5 py-4 bg-gray-50 border-t flex justify-end gap-3">

          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-2xl border border-gray-300 hover:bg-gray-100 transition font-medium"
=======
        <div className="px-6 py-4 border-t border-gray-200 bg-gray-50 flex justify-end space-x-3 shrink-0">
          <button 
            type="button" 
            onClick={onClose}
            className="px-5 py-2.5 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-100 transition-colors font-medium focus:ring-2 focus:ring-gray-200 outline-none"
>>>>>>> b28897f4c6b1b26cffa89780bfce76cd73dfa619
          >
            Cancel
          </button>

          <button
            type="submit"
            form="tenderForm"
<<<<<<< HEAD
            disabled={loading}
            className="px-6 py-2.5 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold hover:scale-105 transition shadow-lg"
=======
            className="px-6 py-2.5 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-medium shadow-sm focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 outline-none relative overflow-hidden group"
>>>>>>> b28897f4c6b1b26cffa89780bfce76cd73dfa619
          >
            {loading ? "Creating..." : "Create Tender"}
          </button>
        </div>
<<<<<<< HEAD

      </div>

    </div>
  )
}

export default UpdateTenderModal
=======
      </div>
    </div>
  );
}

export default UpdateTenderModal
>>>>>>> b28897f4c6b1b26cffa89780bfce76cd73dfa619
