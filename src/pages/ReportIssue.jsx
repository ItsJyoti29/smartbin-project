import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const ReportIssue = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    areaType: "",
    location: "",
    address: "",
    image: null,
  });

  // ✅ handleChange
  const handleChange = (e) => {
    if (e.target.type === "file") {
      setFormData({ ...formData, image: e.target.files[0] });
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  // ✅ submit FIXED
  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log("Submitting:", formData); // 🔥 debug

    try {
      const data = new FormData();
      data.append("name", formData.name);
      data.append("phone", formData.phone);
      data.append("areaType", formData.areaType);
      data.append("location", formData.location);
      data.append("address", formData.address);
      data.append("image", formData.image);

      const res = await axios.post(
        "http://localhost:5000/api/complaints",
        data,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      console.log("Response:", res.data);

      alert("Complaint Submitted ✅");
      navigate("/");

    } catch (err) {
      console.log("ERROR:", err);
      alert("Error submitting complaint ❌");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#020617] via-[#020b2d] to-[#000814] text-white flex items-center justify-center px-4">
      
      <div className="w-full max-w-3xl bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 shadow-xl">
        
        <h2 className="text-3xl font-bold text-center mb-6">
          🚨 Report Dustbin Issue
        </h2>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5">

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            onChange={handleChange}
            className="bg-white/10 p-3 rounded-lg outline-none focus:ring-2 focus:ring-teal-400"
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            onChange={handleChange}
            className="bg-white/10 p-3 rounded-lg outline-none focus:ring-2 focus:ring-teal-400"
          />

          <select
            name="areaType"
            onChange={handleChange}
            className="bg-white/10 p-3 rounded-lg outline-none focus:ring-2 focus:ring-teal-400"
          >
            <option value="" className="text-black">Select Area Type</option>
            <option value="Urban" className="text-black">Urban</option>
            <option value="Rural" className="text-black">Rural</option>
          </select>

          <input
            type="text"
            name="location"
            placeholder="Location / Landmark"
            onChange={handleChange}
            className="bg-white/10 p-3 rounded-lg outline-none focus:ring-2 focus:ring-teal-400"
          />

          <textarea
            name="address"
            placeholder="Full Address"
            onChange={handleChange}
            className="bg-white/10 p-3 rounded-lg outline-none focus:ring-2 focus:ring-teal-400 md:col-span-2"
          ></textarea>

          {/* ✅ IMPORTANT FIX */}
          <input
            type="file"
            name="image"
            onChange={handleChange}
            className="bg-white/10 p-3 rounded-lg md:col-span-2"
          />

          <button
            type="submit"
            className="md:col-span-2 mt-4 py-3 rounded-xl bg-gradient-to-r from-red-500 to-red-700 hover:scale-[1.02] transition font-semibold shadow-lg"
          >
            Submit Complaint
          </button>
        </form>

        <p
          onClick={() => navigate("/")}
          className="text-center text-teal-400 mt-6 cursor-pointer hover:underline"
        >
          ← Back to Dashboard
        </p>
      </div>
    </div>
  );
};

export default ReportIssue;