import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const UserLogin = () => {
  const { role } = useParams(); // user | worker | admin
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        { email, password }
      );

      const data = res.data;

      // 🔥 Save full user + token
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      // 🔥 Role-based redirect (correct path)
      if (data.user.role === "user") {
        navigate("/public/dashboard");
      } else if (data.user.role === "worker") {
        navigate("/worker/dashboard");
      } else if (data.user.role === "admin") {
        navigate("/admin/dashboard");
      } else {
        setError("Invalid role");
      }

    } catch (err) {
      setError(
        err.response?.data?.msg || "Invalid email or password"
      );
    } finally {
      setLoading(false);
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
            {role?.toUpperCase()}
          </span>{" "}
          Login
        </h2>

        <p className="text-center text-gray-400 mb-8">
          Enter your credentials to continue
        </p>

        {/* Error */}
        {error && (
          <div className="mb-4 text-sm text-red-400 bg-red-500/10 
            border border-red-500/20 rounded p-2">
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="text-sm text-gray-400">Email</label>
            <input
              type="email"
              required
              placeholder="you@example.com"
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
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default UserLogin;
