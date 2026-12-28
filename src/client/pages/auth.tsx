import { Navigate } from "react-router-dom";
import { useUser } from "../hooks/auth.ts";

export default function AuthPage() {
  const { user, loading } = useUser();

  if (loading) return <p aria-busy="true">Loading...</p>;
  if (user) return <Navigate to="/" replace />;

  return (
    <main className="container">
      <a role="button" href="/api/auth/google">Login with Google</a>
    </main>
  );
}
