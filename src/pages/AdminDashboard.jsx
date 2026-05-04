import React, { useEffect, useState } from "react";
import axios from "axios";

const statusTextColor = {
  EMPTY: "text-green-400",
  MEDIUM: "text-yellow-400",
  FULL: "text-red-500",
};

const barColor = {
  EMPTY: "bg-green-500",
  MEDIUM: "bg-yellow-400",
  FULL: "bg-red-500",
};

const AdminDashboard = () => {

  const [complaints, setComplaints] = useState([]);
  const [bins, setBins] = useState([]); // 🔥 NEW

  // ✅ FETCH COMPLAINTS
  useEffect(() => {
    const fetchComplaints = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/complaints");
        setComplaints(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchComplaints();
  }, []);

  // 🔥 FETCH BINS (ESP DATA)
  useEffect(() => {
    const fetchBins = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/bins");
        setBins(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchBins();

    const interval = setInterval(fetchBins, 5000); // auto refresh
    return () => clearInterval(interval);
  }, []);

  // ✅ DELETE
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/complaints/${id}`);
      setComplaints((prev) => prev.filter((c) => c._id !== id));
      alert("Complaint Deleted ✅");
    } catch (err) {
      console.log(err);
      alert("Error deleting ❌");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#020617] via-[#020b2d] to-[#000814] text-white px-6 py-10">
      
      <h1 className="text-4xl font-bold text-center mb-2">
        Authority / Admin Dashboard
      </h1>

      <p className="text-center text-gray-400 mb-10">
        Role: ADMIN
      </p>

      <h2 className="text-2xl font-semibold mb-4">
        🚮 Monitor All Bins
      </h2>

      {/* 🔥 DYNAMIC BINS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {bins.length === 0 ? (
          <p className="text-gray-400">No bin data yet</p>
        ) : (
          bins.map((bin) => (
            <div key={bin._id} className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 shadow-lg">
              
              <h3 className="text-xl font-semibold">
                📍 {bin.area}
              </h3>

              <p className="text-sm text-gray-400 mb-3">
                {bin.city}
              </p>

              <div className="w-full bg-white/10 h-3 rounded-full overflow-hidden mb-2">
                <div
                  className={`h-3 ${barColor[bin.status || "EMPTY"]}`}
                  style={{ width: `${bin.level || 0}%` }}
                ></div>
              </div>

              <p className="text-sm mb-1">
                Fill Level: <b>{bin.level || 0}%</b>
              </p>

              <p className={`font-semibold ${statusTextColor[bin.status || "EMPTY"]}`}>
                Status: {bin.status || "EMPTY"}
              </p>

            </div>
          ))
        )}
      </div>

      <h2 className="text-2xl font-semibold mb-4">
        📢 Handle Complaints
      </h2>

      <div className="overflow-x-auto bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-white/10">
            <tr>
              <th className="p-4">Name</th>
              <th className="p-4">Phone</th>
              <th className="p-4">Area</th>
              <th className="p-4">Location</th>
              <th className="p-4">Address</th>
              <th className="p-4">Photo</th>
              <th className="p-4">Status</th>
              <th className="p-4">Action</th>
            </tr>
          </thead>

          <tbody>
            {complaints.length === 0 ? (
              <tr>
                <td colSpan="8" className="p-4 text-center text-gray-400">
                  No complaints yet
                </td>
              </tr>
            ) : (
              complaints.map((c) => (
                <tr key={c._id} className="border-b border-white/5">

                  <td className="p-4">{c.name}</td>
                  <td className="p-4">{c.phone}</td>
                  <td className="p-4">{c.areaType}</td>
                  <td className="p-4">{c.location}</td>
                  <td className="p-4">{c.address}</td>

                  <td className="p-4">
                    {c.image ? (
                      <img
                        src={`http://localhost:5000/uploads/${c.image}`}
                        alt="complaint"
                        className="w-14 h-14 object-cover rounded"
                      />
                    ) : (
                      "No Image"
                    )}
                  </td>

                  <td className="p-4 text-yellow-400 font-semibold">
                    {c.status || "Pending"}
                  </td>

                  <td className="p-4">
                    <button
                      onClick={() => handleDelete(c._id)}
                      className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </td>

                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-12 bg-red-600/20 border border-red-500/30 rounded-2xl p-6">
        <h3 className="text-xl font-semibold text-red-400 mb-2">
          🚨 Alerts
        </h3>
        <p className="text-sm text-gray-300">
          Some bins are FULL and require immediate action.
        </p>
      </div>

      <div className="text-center mt-10 text-gray-400">
        Smart Bin Monitoring System
      </div>
    </div>
  );
};

export default AdminDashboard;