import { sql, type BunRequest } from "bun";
import { getUser } from "../lib/auth"

export default async function getCampaigns(req: BunRequest) {
  const user = await getUser(req);
  if (req.params.delete_ended == "true") await sql`DELETE FROM campaigns WHERE user_id = ${user.id} AND end_at < now()`;
  if (!user) return Response.json({ error: "Not logged in" }, { status: 401 });
  const campaigns = await sql`SELECT id, title, max_budget, start_at, end_at FROM notifications WHERE user_id = ${user.id}`;
  return Response.json(campaigns);
}

export async function getCampaign(req: BunRequest) {
  const user = await getUser(req);
  if (!user) return Response.json({ error: "Not logged in" }, { status: 401 });
  if (!req.params.id) return Response.json({ error: "Bad request" }, { status: 400 });
  const [result] = await sql`SELECT * FROM campaigns WHERE user_id = ${user.id} AND id = ${req.params.id}`;
  if (!result) return Response.json({ error: "Not found" }, { status: 404 });
  return Response.json(result);
}
