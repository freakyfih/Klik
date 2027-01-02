import { serve, sql } from "bun";
import index from "../client/index.html";
import { googleCallback, startGoogle, getMe, postLogout } from "./routes/auth.ts";
import { getNotifications, getNotification, markNotifAsRead, deleteNotification } from "./routes/notifications.ts";

await sql`SELECT 1`;

const server = serve({
  routes: {
    // Serve index.html for all unmatched routes.
    "/*": index,

    "/api/auth/google": { GET: startGoogle },
    "/api/auth/google/callback": { GET: googleCallback },
    "/api/auth/logout": { POST: postLogout },
    "/api/notifications": { GET: getNotifications },
    "/api/notifications/:id": { GET: getNotification, DELETE: deleteNotification },
    "/api/notifications/read": { POST: markNotifAsRead },
    "/api/me": { GET: getMe },

    "/api/*": () => Response.json({ error: "Not found" }, { status: 404 })
  },

  development: process.env.NODE_ENV !== "production" && {
    // Enable browser hot reloading in development
    hmr: true,

    // Echo console logs from the browser to the server
    console: true,
  },
});

console.log(`🚀 Server running at ${server.url}`);
