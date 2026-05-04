import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const roles = [
    {
      title: "Public User",
      role: "user",
      desc: [
        "View Bin Status",
        "Raise Complaints",
        "Donate for Clean City",
      ],
    },
    {
      title: "Worker",
      role: "worker",
      desc: [
        "View Assigned Bins",
        "Update Collection Status",
      ],
    },
    {
      title: "Authority / Admin",
      role: "admin",
      desc: [
        "Monitor All Bins",
        "Handle Complaints",
        "Receive Alerts",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#020617] to-[#020617] text-white flex flex-col items-center justify-center px-6">

      <h1 className="text-3xl font-bold mb-10">
        Choose Your Role
      </h1>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl w-full">

        {roles.map((item) => (
          <div
            key={item.role}
            className="bg-[#020617]/90 border border-gray-800 rounded-xl p-6 shadow-lg 
                       hover:scale-105 hover:border-cyan-400 transition duration-300"
          >
            <h2 className="text-xl font-semibold mb-2">
              {item.title}
            </h2>

            <p className="text-sm text-gray-400 mb-4">
              Role: {item.role.toUpperCase()}
            </p>

            <ul className="text-sm text-gray-300 mb-6 space-y-1">
              {item.desc.map((d, i) => (
                <li key={i}>• {d}</li>
              ))}
            </ul>

            <button
              onClick={() => navigate(`/login/${item.role}`)}
              className="w-full py-2 rounded bg-gradient-to-r from-green-400 to-cyan-400 
                         text-black font-semibold hover:opacity-90 transition"
            >
              Login as {item.role}
            </button>
          </div>
        ))}
      </div>

      <button
        onClick={() => navigate("/")}
        className="mt-10 text-cyan-400 hover:underline"
      >
        ← Back to Home
      </button>
    </div>
  );
};

export default Login;
