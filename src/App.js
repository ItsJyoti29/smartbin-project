import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./pages/Footer";

import Home from "./pages/Home";
import Login from "./pages/Login";
import UserLogin from "./pages/UserLogin";
import WorkerLogin from "./pages/WorkerLogin";
import PublicRegister from "./pages/PublicRegister";
import Profile from "./pages/Profile";
import AdminDashboard from "./pages/AdminDashboard";
import PublicDashboard from "./pages/PublicDashboard";
import ReportIssue from "./pages/ReportIssue";
import WorkerDashboard from "./pages/WorkerDashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminLogin from "./pages/AdminLogin";
import VideoPage from "./pages/VideoPage";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        {/* ---------- Public Routes ---------- */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<Home />} />
        <Route path="/target" element={<Home />} />
        <Route path="/whychoosesmartbins" element={<Home />} />

        <Route path="/login" element={<Login />} />
        <Route path="/login/user" element={<UserLogin />} />
        <Route path="/login/worker" element={<WorkerLogin />} />
        <Route path="/login/admin" element={<AdminLogin />} />

        <Route path="/publicregister" element={<PublicRegister />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/report-issue" element={<ReportIssue />} />
        <Route path="/worker/dashboard" element={<WorkerDashboard />} />
        
        <Route path="/video" element={<VideoPage />} />

        {/* ---------- Protected Routes ---------- */}
        <Route element={<ProtectedRoute />}>
          
          {/* ADMIN */}
          <Route path="/admin/dashboard" element={<AdminDashboard />} />

          {/* USER */}
          <Route path="/public/dashboard" element={<PublicDashboard />} />
          <Route path="/user/report-issue" element={<ReportIssue />} />

        </Route>

      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;