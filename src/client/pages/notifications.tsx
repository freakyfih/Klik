import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { NotificationItem } from "@/shared/types";
import { NotificationCard, NotificationPopup } from "../components/notification";
import { useNotifications } from "../hooks/notifications";

export default function NotificationsPage() {
  const { notifications, setNotifications, loading, error } = useNotifications();
  const [acceptedId, setAcceptedId] = useState<string | null>(null);
  const [acceptError, setAcceptError] = useState<string | null>(null);
  const navigate = useNavigate();
  const accepted = notifications.find((n) => n.id === acceptedId);

  async function reject(id: string) {
    const res = await fetch(`/api/notifications/${id}`, { method: "DELETE" });
    if (res.ok) setNotifications((prev) => prev.filter((n) => n.id !== id));
  }

  async function accept({ id, agent_id, action, walkthrough_required }: NotificationItem, discussion: boolean = false) {
    //AI Integration notes here
    //Set walkthrough settings if walkthrough and discussion if which
    //Make the chat and return chat id to be inputted to state
    if (walkthrough_required || discussion) return navigate("/chat", { state: { agent_id, action } }); //Change agent_id and action to the return of the SQL INSERT
    setAcceptError(null);
    const res = await fetch("/api/agents/run", { //API not yet created later for AI Integ
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ agent_id, action }),
    });
    if (res.ok) return reject(id);
    setAcceptedId(null);
    setAcceptError("Gagal menjalankan. Coba lagi nanti.");
  }

  return (<article>
    {loading && <p aria-busy="true">Memuat...</p>}
    {error && <p>{error}</p>}
    {acceptError && <p><small>{acceptError}</small></p>}
    {!loading && !error && notifications.length === 0 && <p>Tidak ada notif</p>}
    {notifications.map((n) => (
      <NotificationCard key={n.id} {...n} disabled={false} onClickAccept={setAcceptedId} onClickReject={reject} />
    ))}
    {accepted && <NotificationPopup {...accepted} show onClickAccept={() => accept(accepted, true)} onClickDiscussion={() => { accept(accepted, true)}} onClickClose={() => setAcceptedId(null)} onClickReject={reject} />}
  </article>)
}
