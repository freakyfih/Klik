import { sql, type BunRequest } from "bun";
import { createSession, deleteSession, getUser, SESSION_COOKIE } from "../lib/auth";

const cookieOptions = {
  httpOnly: true, // browser JavaScript can't read it
  sameSite: "lax" as const,
  path: "/",
  secure: process.env.NODE_ENV === "production",
};

export async function getMe(req: BunRequest) {
  const user = await getUser(req);
  if (!user) return Response.json({ error: "Not logged in" }, { status: 401 });
  return Response.json({ user });
}

export async function postLogout(req: BunRequest) {
  const token = req.cookies.get(SESSION_COOKIE);
  if (token) await deleteSession(token);

  req.cookies.delete(SESSION_COOKIE);
  return Response.json({ ok: true });
}

export function startGoogle(req: BunRequest) {
  const state = crypto.randomUUID();
  req.cookies.set("oauth_state", state, { ...cookieOptions, maxAge: 600 });

  const url = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  url.search = new URLSearchParams({
    client_id: process.env.GOOGLE_CLIENT_ID!,
    redirect_uri: process.env.GOOGLE_REDIRECT_URI!,
    response_type: "code",
    scope: "openid email profile",
    state,
  }).toString();
  return Response.redirect(url.toString(), 302);
}

export async function googleCallback(req: BunRequest) {
  // 1. Check state
  const params = new URL(req.url).searchParams;
  const code = params.get("code");
  const state = params.get("state");
  if (!code || !state || state !== req.cookies.get("oauth_state")) {
    return new Response("Invalid login attempt", { status: 400 });
  }

  const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    body: new URLSearchParams({
      code,
      client_id: process.env.GOOGLE_CLIENT_ID!,
      client_secret: process.env.GOOGLE_CLIENT_SECRET!,
      redirect_uri: process.env.GOOGLE_REDIRECT_URI!,
      grant_type: "authorization_code",
    }),
  });
  if (!tokenRes.ok) {
    console.error("Token error:", await tokenRes.text());
    return new Response("Google login failed", { status: 502 });
  }
  const { access_token } = (await tokenRes.json()) as { access_token: string };

  const profileRes = await fetch("https://openidconnect.googleapis.com/v1/userinfo", {
    headers: { Authorization: `Bearer ${access_token}` },
  });
  if (!profileRes.ok) return new Response("Google login failed", { status: 502 });
  const profile = (await profileRes.json()) as {
    sub: string; email: string; name?: string; picture?: string;
  };

  const [user] = await sql`
    INSERT INTO users (google_sub, email, name, avatar_url)
    VALUES (${profile.sub}, ${profile.email}, ${profile.name ?? null}, ${profile.picture ?? null})
    ON CONFLICT (google_sub) DO UPDATE
    SET email = EXCLUDED.email, name = EXCLUDED.name, avatar_url = EXCLUDED.avatar_url
    RETURNING id
  `;

  const token = await createSession(user.id);
  req.cookies.set(SESSION_COOKIE, token, { ...cookieOptions, maxAge: 60 * 60 * 24 * 7 });
  req.cookies.delete("oauth_state");

  req.cookies.delete("oauth_state");

    return Response.redirect("/", 302);
  }
}
