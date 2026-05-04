import React from "react";

const assignedBins = [
  {
    id: 1,
    area: "Government Girls Polytechnic",
    city: "Almora",
    fill: 85,
    status: "FULL",
    collection: "Pending",
  },
  {
    id: 2,
    area: "Main Market",
    city: "Almora",
    fill: 40,
    status: "MEDIUM",
    collection: "Collected",
  },
];

const statusColor = {
  EMPTY: "text-green-400",
  MEDIUM: "text-yellow-400",
  FULL: "text-red-500",
};

const barColor = {
  EMPTY: "bg-green-500",
  MEDIUM: "bg-yellow-400",
  FULL: "bg-red-500",
};

const WorkerDashboard = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#020617] via-[#020b2d] to-[#000814] text-white px-6 py-10">
      
      {/* Header */}
      <h1 className="text-4xl font-bold text-center mb-3">
        Worker Dashboard
      </h1>
      <p className="text-center text-gray-400 mb-10">
        Role: WORKER
      </p>

      {/* Assigned Bins */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        {assignedBins.map((bin) => (
          <div
            key={bin.id}
            className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition"
          >
            <h2 className="text-xl font-semibold mb-1">
              📍 {bin.area}
            </h2>
            <p className="text-sm text-gray-400 mb-4">
              {bin.city}
            </p>

            {/* Fill Bar */}
            <div className="w-full bg-white/10 h-3 rounded-full overflow-hidden mb-2">
              <div
                className={`h-3 ${barColor[bin.status]}`}
                style={{ width: `${bin.fill}%` }}
              ></div>
            </div>

            <p className="text-sm mb-2">
              Fill Level: <b>{bin.fill}%</b>
            </p>

            <p className={`font-semibold mb-4 ${statusColor[bin.status]}`}>
              Status: {bin.status}
            </p>

            {/* Collection Status */}
            <div className="flex items-center justify-between">
              <span className="text-sm">
                Collection:{" "}
                <b
                  className={
                    bin.collection === "Collected"
                      ? "text-green-400"
                      : "text-red-400"
                  }
                >
                  {bin.collection}
                </b>
              </span>

              <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-teal-400 to-green-500 text-black font-semibold hover:scale-105 transition">
                Mark as Collected
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="text-center mt-10 text-gray-400">
        Smart Bin Monitoring System
      </div>
    </div>
    

    
  );
};

export default WorkerDashboard;
