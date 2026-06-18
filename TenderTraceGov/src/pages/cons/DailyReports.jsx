import React, { useEffect, useState } from "react";

const DailyReport = ({ projectId }) => {
  const [materials, setMaterials] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [submittedToday, setSubmittedToday] = useState(false);
  const [existingReport, setExistingReport] = useState(null);
  const [form, setForm] = useState({
    productName: "",
    quantity: "",
    unit: "quantity type",
    price: "",
    total: 0,
    productImage: null,
    billImage: null,
    codeImage: null,
  });

  // preview state
  const [previews, setPreviews] = useState({
    productImage: null,
    billImage: null,
    codeImage: null,
  });


  // Auto calculate total
  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      total: Number(prev.quantity || 0) * Number(prev.price || 0),
    }));
  }, [form.quantity, form.price]);

  // Image handler (form + preview)
  const handleImage = (e, key) => {
    const file = e.target.files[0];
    if (!file) return;

    setForm((prev) => ({
      ...prev,
      [key]: file,
    }));

    setPreviews((prev) => ({
      ...prev,
      [key]: URL.createObjectURL(file),
    }));
  };

  useEffect(() => {
  if (!projectId) return;

  const loadTodayReport = async () => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/daily-report/today/${projectId}`
      );

      const data = await res.json();

      if (data.success) {
        setSubmittedToday(data.submittedToday);

        if (data.report) {
          setMaterials(data.report.materials);
        } else {
          setMaterials([]);
        }
      }
    } catch (err) {
      console.log(err);
    }
  };

  loadTodayReport();
}, [projectId]);  // Add material
  const handleAddMaterial = (e) => {
    e.preventDefault();

    if (
      !form.productName ||
      !form.quantity ||
      !form.price ||
      !form.productImage ||
      !form.billImage ||
      !form.codeImage
    ) {
      alert("All fields required");
      return;
    }

    setMaterials([...materials, form]);

    setForm({
      productName: "",
      quantity: "",
      unit: "kg",
      price: "",
      total: 0,
      productImage: null,
      billImage: null,
      codeImage: null,
    });

    setPreviews({
      productImage: null,
      billImage: null,
      codeImage: null,
    });

    setShowForm(false);
  };
const removeImage = (key) => {
  setForm((prev) => ({
    ...prev,
    [key]: null,
  }));

  setPreviews((prev) => ({
    ...prev,
    [key]: null,
  }));
};
  // Submit
  const submitDailyReport = async () => {
  try {
    const formData = new FormData();

    formData.append("projectId", projectId);
    formData.append("date", new Date().toISOString());

    formData.append(
      "data",
      JSON.stringify(
        materials.map((m) => ({
          productName: m.productName,
          quantity: m.quantity,
          unit: m.unit,
          price: m.price,
          total: m.total,
        }))
      )
    );

    materials.forEach((m) => {
      formData.append("productImage", m.productImage);
      formData.append("billImage", m.billImage);
      formData.append("codeImage", m.codeImage);
    });

    const res = await fetch("http://localhost:5000/api/daily-report", {
      
      method: "POST",
      body: formData,
    });

    const result = await res.json();

    console.log(result);

    if (!res.ok) {
      throw new Error(result.message);
    }

    setSubmittedToday(true);
    setExistingReport(result.report);

    setMaterials(result.report.materials);


    alert("Daily Report Submitted Successfully!");

  } catch (err) {
    console.error(err);
    alert("Error submitting report");
  }
};

  return (
    <div className="bg-white rounded-3xl p-6">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">📦 Daily Project Details</h2>

        <button
          onClick={() => setShowForm(true)}
          disabled={submittedToday}
          className={`px-4 py-2 rounded-xl ${
            submittedToday ? "bg-gray-400" : "bg-blue-600 text-white"
          }`}
        >
          + Add Material
          </button>
                </div>

                <p className="text-sm text-gray-500 mb-4">
                  Date: {new Date().toLocaleDateString()}
                </p>

                {/* LIST */}
                {submittedToday ? (
            <div className="p-4 bg-green-100 text-green-700 rounded-xl">
              <h3 className="font-bold mb-3">
                ✅ Today's report submitted
              </h3>

              {materials.map((m, i) => (
                <div key={i} className="border bg-white p-3 mt-2 rounded">
                  <div className="flex justify-between">
                    <span className="font-bold">
                      {m.productName}
                    </span>

                    <span>
                      ₹{m.total}
                    </span>
                  </div>

                  <div className="text-sm text-gray-500">
                    {m.quantity} {m.unit} × ₹{m.price}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <>
              {materials.map((m, i) => (
                <div key={i} className="border p-3 rounded-xl mb-2">
                  <div className="flex justify-between">
                    <h3 className="font-bold">{m.productName}</h3>
                    <span className="text-green-600 font-bold">
                      ₹{m.total}
                    </span>
                  </div>

                  <p className="text-sm text-gray-500">
                    {m.quantity} {m.unit} × ₹{m.price}
                  </p>
                </div>
              ))}

              {materials.length > 0 && (
                <button
                  onClick={submitDailyReport}
                  className="mt-5 w-full bg-green-600 text-white py-3 rounded-xl font-bold"
                >
                  Submit Today's Report
                </button>
              )}
            </>
          )}

      {/* FORM MODAL */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-2xl w-full max-w-lg">

            <h2 className="text-lg font-bold mb-3">Add Material</h2>

            <form onSubmit={handleAddMaterial} className="space-y-3">

              <input
                placeholder="Product Name"
                className="w-full border p-2 rounded"
                value={form.productName}
                onChange={(e) =>
                  setForm({ ...form, productName: e.target.value })
                }
              />

              <div className="flex gap-2">
                <input
                  type="number"
                  placeholder="Quantity"
                  className="w-2/3 border p-2 rounded"
                  value={form.quantity}
                  onChange={(e) =>
                    setForm({ ...form, quantity: e.target.value })
                  }
                />

                <select
                  className="w-1/3 border p-2 rounded"
                  value={form.unit}
                  onChange={(e) =>
                    setForm({ ...form, unit: e.target.value })
                  }
                >
                  <option>quantity type</option>
                  <option>kg</option>
                  <option>ton</option>
                  <option>pcs</option>
                  <option>truck</option>
                  <option>unit</option>
                </select>
              </div>

              <input
                type="number"
                placeholder="Price"
                className="w-full border p-2 rounded"
                value={form.price}
                onChange={(e) =>
                  setForm({ ...form, price: e.target.value })
                }
              />

              <p className="font-semibold">Add Images</p>

              <div className="flex gap-4 flex-wrap">

                {/* PRODUCT */}
                <div className="flex flex-col items-center">
                  <label
                    htmlFor="productImage"
                    className="bg-blue-800 p-2 rounded-2xl text-white cursor-pointer"
                  >
                    + Product
                  </label>

                  <input
                    id="productImage"
                    type="file"
                    className="hidden"
                    accept="image/*"
                    onChange={(e) => handleImage(e, "productImage")}
                  />

                  {previews.productImage && (
                    <div className="relative mt-2">
                      <img
                        src={previews.productImage}
                        alt="Product"
                        className="w-20 h-20 object-cover rounded-lg border"
                      />

                      <button
                        type="button"
                        onClick={() => removeImage("productImage")}
                        className="absolute -top-2 -right-2 bg-red-500 text-white w-6 h-6 rounded-full flex items-center justify-center font-bold shadow"
                      >
                        ×
                      </button>
                    </div>
                  )}
                </div>

                {/* BILL */}
                <div className="flex flex-col items-center">
                  <label
                    htmlFor="billImage"
                    className="bg-blue-800 p-2 rounded-2xl text-white cursor-pointer"
                  >
                    + Bill
                  </label>

                  <input
                    id="billImage"
                    type="file"
                    className="hidden"
                    accept="image/*"
                    onChange={(e) => handleImage(e, "billImage")}
                  />

                  {previews.billImage && (
                    <div className="relative mt-2">
                      <img
                        src={previews.billImage}
                        alt="Bill"
                        className="w-20 h-20 object-cover rounded-lg border"
                      />

                      <button
                        type="button"
                        onClick={() => removeImage("billImage")}
                        className="absolute -top-2 -right-2 bg-red-500 text-white w-6 h-6 rounded-full flex items-center justify-center font-bold shadow"
                      >
                        ×
                      </button>
                    </div>
                  )}
                </div>

                {/* BAR CODE */}
                <div className="flex flex-col items-center">
                  <label
                    htmlFor="codeImage"
                    className="bg-blue-800 p-2 rounded-2xl text-white cursor-pointer"
                  >
                    + Bar Code
                  </label>

                  <input
                    id="codeImage"
                    type="file"
                    className="hidden"
                    accept="image/*"
                    onChange={(e) => handleImage(e, "codeImage")}
                  />

                  {previews.codeImage && (
                    <div className="relative mt-2">
                      <img
                        src={previews.codeImage}
                        alt="Barcode"
                        className="w-20 h-20 object-cover rounded-lg border"
                      />

                      <button
                        type="button"
                        onClick={() => removeImage("codeImage")}
                        className="absolute -top-2 -right-2 bg-red-500 text-white w-6 h-6 rounded-full flex items-center justify-center font-bold shadow"
                      >
                        ×
                      </button>
                    </div>
                  )}
                </div>

              </div>

              <p className="font-bold">Total: ₹{form.total}</p>

              <div className="flex justify-end gap-2 mt-4">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-4 py-2 bg-gray-300 rounded"
                >
                  Cancel
                </button>

                <button className="px-4 py-2 bg-blue-600 text-white rounded">
                  Save
                </button>
              </div>

            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default DailyReport;