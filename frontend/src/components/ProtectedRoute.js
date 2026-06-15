import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, role }) {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  if (!token) return <Navigate to="/" />;

  if (role && user.role !== role) {
    return <h2>Access Denied</h2>;
  }

  return children;
}