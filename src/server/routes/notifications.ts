import { type BunRequest, sql } from "bun";
import { getUser } from "../lib/auth";

export async function getNotifications(req: BunRequest) {
  const user = await getUser(req);
  if (req.params.delete_expired == "true") await sql`DELETE FROM notifications WHERE user_id = ${user.id} AND deadline < now()`;
  if (!user) return Response.json({ error: "Not logged in" }, { status: 401 });
  const notifications = await sql`SELECT id, title, description, important, agent_id, action, walkthrough_required FROM notifications WHERE user_id = ${user.id}`;
  return Response.json(notifications);
}

export async function markNotifAsRead(req: BunRequest) {
  const user = await getUser(req);
  if (!user) return Response.json({ error: "Not logged in" }, { status: 401 });
    const result = await sql`
      UPDATE notifications SET read = TRUE WHERE user_id = ${user.id} AND read = FALSE
      `
  return Response.json(result);
}

export async function getNotification(req: BunRequest) {
  const user = await getUser(req);
  if (!user) return Response.json({ error: "Not logged in" }, { status: 401 });
  if (!req.params.id) return Response.json({ error: "Bad request" }, { status: 400 });
  const [result] = await sql`SELECT * FROM notifications WHERE user_id = ${user.id} AND id = ${req.params.id}`;
  if (!result) return Response.json({ error: "Not found" }, { status: 404 });
  return Response.json(result);
}

export async function deleteNotification(req: BunRequest) {
  const user = await getUser(req);
  if (!user) return Response.json({ error: "Not logged in" }, { status: 401 });
  if (!req.params.id) return Response.json({ error: "Bad request" }, { status: 400 });
  const result = await sql`DELETE FROM notifications WHERE user_id = ${user.id} AND id = ${req.params.id}`;
  return Response.json(result);
}
