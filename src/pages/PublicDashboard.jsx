import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const statusStyles = {
  EMPTY: {
    text: "text-green-400",
    bg: "bg-green-500/20",
    bar: "bg-green-500",
  },
  MEDIUM: {
    text: "text-yellow-400",
    bg: "bg-yellow-400/20",
    bar: "bg-yellow-400",
  },
  FULL: {
    text: "text-red-500",
    bg: "bg-red-500/20",
    bar: "bg-red-500",
  },
};

const PublicDashboard = () => {
  const navigate = useNavigate();
  const [bins, setBins] = useState([]);

  // 🔥 FETCH DATA FROM BACKEND
  const fetchBins = async () => {
    try {
      const binIds = ["BIN-001", "BIN-002", "BIN-003"];

      const responses = await Promise.all(
        binIds.map((id) =>
          axios.get(`http://localhost:5000/api/bins/${id}`)
        )
      );

      const formattedBins = responses.map((res, index) => {
        const level = res.data.level;

        let status = "EMPTY";
        if (level >= 80) status = "FULL";
        else if (level >= 40) status = "MEDIUM";

        return {
          id: index + 1,
          binId: res.data.binId,
          area: res.data.area,
          city: res.data.city,
          fill: level,
          status,
          updated: "Just now",
        };
      });

      setBins(formattedBins);
    } catch (error) {
      console.error("Error fetching bins:", error);
    }
  };

  useEffect(() => {
    fetchBins();
    const interval = setInterval(fetchBins, 10000); // Auto refresh 10 sec
    return () => clearInterval(interval);
  }, []);

  const totalBins = bins.length;
  const fullBins = bins.filter((b) => b.status === "FULL").length;
  const mediumBins = bins.filter((b) => b.status === "MEDIUM").length;
  const emptyBins = bins.filter((b) => b.status === "EMPTY").length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#020617] via-[#020b2d] to-[#000814] text-white px-6 py-10">
      
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold">
          Smart Bin Public Dashboard
        </h1>
        <p className="text-gray-400 mt-2">
          Auto Refresh: 10s
        </p>
      </div>

      {/* Summary Stats */}
      <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-6 mb-12">
        <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-center">
          <p className="text-sm text-gray-400">Total Bins</p>
          <p className="text-2xl font-bold">{totalBins}</p>
        </div>

        <div className="bg-white/5 border border-green-500/20 rounded-xl p-4 text-center">
          <p className="text-sm text-green-400">Empty</p>
          <p className="text-2xl font-bold">{emptyBins}</p>
        </div>

        <div className="bg-white/5 border border-yellow-400/20 rounded-xl p-4 text-center">
          <p className="text-sm text-yellow-400">Medium</p>
          <p className="text-2xl font-bold">{mediumBins}</p>
        </div>

        <div className="bg-white/5 border border-red-500/20 rounded-xl p-4 text-center">
          <p className="text-sm text-red-500">Full</p>
          <p className="text-2xl font-bold">{fullBins}</p>
        </div>
      </div>

      {/* Bin Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {bins.map((bin) => (
          <div
            key={bin.id}
            className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition"
          >
            <div className="flex justify-between items-center mb-2">
              <h2 className="text-xl font-semibold">
                📍 {bin.area}
              </h2>
              <span className="flex items-center gap-1 text-green-400 text-sm">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                LIVE
              </span>
            </div>

            <p className="text-xs text-gray-400 mb-1">
              {bin.city}
            </p>

            <p className="text-xs text-gray-500 mb-4">
              Bin ID: {bin.binId}
            </p>

            <div className="w-full bg-white/10 h-4 rounded-full overflow-hidden mb-3 relative">
              <div
                className={`h-4 ${statusStyles[bin.status].bar} flex items-center justify-center text-xs font-semibold`}
                style={{ width: `${bin.fill}%` }}
              >
                {bin.fill}%
              </div>
            </div>

            <div className="flex justify-between items-center">
              <span
                className={`px-3 py-1 rounded-full text-sm font-semibold ${statusStyles[bin.status].bg} ${statusStyles[bin.status].text}`}
              >
                {bin.status}
              </span>

              <span className="text-xs text-gray-400">
                Updated: {bin.updated}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center mt-14">
        <button
          onClick={() => navigate("/report-issue")}
          className="px-12 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-semibold shadow-lg hover:shadow-red-500/40 transition"
        >
          🚨 Report Issue
        </button>
      </div>

      <div className="text-center mt-6">
        <span
          onClick={() => navigate("/")}
          className="text-teal-400 cursor-pointer hover:underline"
        >
          ← Back to Home
        </span>
      </div>
    </div>
  );
};

export default PublicDashboard;
