import { useEffect, useState } from "react";
import type { NotificationItem } from "../../shared/types";

export function useNotifications() {
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("/api/notifications");
        if (!res.ok) throw new Error(`Failed: ${res.status}`);
        setNotifications(await res.json());
      } catch (err) {
        console.error(err);
        setError("Could not load notifications.");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return { notifications, setNotifications, loading, error };
}
