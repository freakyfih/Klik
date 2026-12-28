import { Navigate, Outlet } from "react-router";
import { useUser } from "../hooks/auth.ts";

export default function RequireAuth() {
  const { user, loading } = useUser();

  if (loading) return <p aria-busy="true">Loading...</p>;
  if (!user) return <Navigate to="/auth" replace />;

  return <Outlet />;
}
