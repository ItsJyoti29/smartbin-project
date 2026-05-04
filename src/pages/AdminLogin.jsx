import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const AdminLogin = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
  e.preventDefault();

  try {
    const res = await axios.post(
      "http://localhost:5000/api/auth/login",
      {
        email,
        password,
        role: "admin",
      }
    );

    console.log("LOGIN RES:", res.data);

    // ✅ FIX: force correct user
    localStorage.setItem(
      "user",
      JSON.stringify({
        email: email,
        role: "admin",
      })
    );

    localStorage.setItem("token", res.data.token);

    // ✅ redirect
    navigate("/admin/dashboard");

  } catch (err) {
    setError("Invalid admin credentials");
  }
};
  return (
    <div className="min-h-screen flex items-center justify-center 
      bg-gradient-to-br from-[#020617] via-black to-[#020617] text-white px-4">

      <div className="w-full max-w-md bg-[#020617]/90 border border-gray-800 
        rounded-2xl p-8 shadow-xl hover:border-cyan-400 transition">

        {/* Back */}
        <button
          onClick={() => navigate("/login")}
          className="text-sm text-cyan-400 hover:underline mb-6"
        >
          ← Back to Role Selection
        </button>

        {/* Heading */}
        <h2 className="text-3xl font-extrabold text-center mb-2">
          <span className="bg-gradient-to-r from-green-400 to-cyan-400 
            bg-clip-text text-transparent">
            Admin
          </span>{" "}
          Login
        </h2>

        <p className="text-center text-gray-400 mb-8">
          Login to manage assigned bins
        </p>

        {/* Error */}
        {error && (
          <div className="mb-4 text-sm text-red-400 bg-red-500/10 
            border border-red-500/20 rounded p-2">
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-5">

          <div>
            <label className="text-sm text-gray-400">Email</label>
            <input
              type="email"
              required
              placeholder="admin@smartbins.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full mt-1 px-4 py-2 rounded-lg 
                bg-[#020617] border border-gray-700 
                focus:outline-none focus:border-cyan-400"
            />
          </div>

          <div>
            <label className="text-sm text-gray-400">Password</label>
            <input
              type="password"
              required
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full mt-1 px-4 py-2 rounded-lg 
                bg-[#020617] border border-gray-700 
                focus:outline-none focus:border-cyan-400"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-lg font-semibold text-black
              bg-gradient-to-r from-green-400 to-cyan-400
              hover:opacity-90 transition"
          >
            {loading ? "Logging in..." : "Login as admin"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
