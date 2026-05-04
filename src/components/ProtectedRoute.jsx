import { Navigate, Outlet, useLocation } from "react-router-dom";

const ProtectedRoute = () => {
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem("user"));

  const path = location.pathname;

  console.log("PATH:", path);
  console.log("USER:", user);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (path.startsWith("/admin") && user.role.toLowerCase() !== "admin") {
    return <Navigate to="/login/admin" replace />;
  }

  if (path.startsWith("/worker") && user.role.toLowerCase() !== "worker") {
    return <Navigate to="/login/worker" replace />;
  }

  if (path.startsWith("/public") && user.role.toLowerCase() !== "user") {
    return <Navigate to="/login/user" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;