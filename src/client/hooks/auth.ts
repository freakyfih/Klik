import { useEffect, useState } from "react";

export type User = {
  id: string;
  email: string;
  name: string | null;
  avatar_url: string | null;
};

export function useUser() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("/api/me");
        if (res.ok) {
          const data = await res.json();
          setUser(data.user);
        }
      } catch (err) {
        console.error("Could not load user:", err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return { user, loading };
}
