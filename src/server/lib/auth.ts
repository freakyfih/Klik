import { sql, type BunRequest } from "bun";

const WEEK = 7 * 24 * 60 * 60 * 1000;

export const SESSION_COOKIE = "session_token";

export function hashToken(token: string) {
  return new Bun.CryptoHasher("sha256").update(token).digest("hex");
}

export async function createSession(userId: string) {
  const token = crypto.randomUUID() + crypto.randomUUID();
  const expiresAt = new Date(Date.now() + WEEK);

  await sql`
    INSERT INTO sessions (token_hash, user_id, expires_at)
    VALUES (${hashToken(token)}, ${userId}, ${expiresAt})
  `;
  return token;
}

export async function getUser(req: BunRequest) {
const sessionToken = req.cookies.get(SESSION_COOKIE);
  if (!sessionToken) return null;

  const [user] = await sql`
    SELECT users.id, users.email, users.name, users.avatar_url
    FROM sessions
    JOIN users ON users.id = sessions.user_id
    WHERE sessions.token_hash = ${hashToken(sessionToken)}
      AND sessions.expires_at > now()
  `;
  return user ?? null;
}

export async function deleteSession(token: string) {
  const hashedToken = hashToken(token);
  return await sql`DELETE FROM sessions WHERE token_hash = ${hashedToken}`;
}
