import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function RoleRoute({
  role,
  children,
}) {
  const { user, loading } = useAuth();

  if (loading) {
    return null; // or a spinner, if you want a loading UI here
  }

  if (!user) {
    return <Navigate to="/" replace />;
  }

  if (user.role !== role) {
    return <Navigate to="/films" replace />;
  }

  return children;
}