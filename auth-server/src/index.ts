import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { auth } from "./auth";
import { config } from "dotenv";
import { resolve } from "path";

// Load .env from the same directory as the project
config({ path: resolve(process.cwd(), ".env") });

const app = new Hono();

app.use(
    "/api/*",
    cors({
        origin: ["http://localhost:3000"],
        allowHeaders: ["Content-Type", "Authorization"],
        allowMethods: ["POST", "GET", "OPTIONS"],
        exposeHeaders: ["Content-Length"],
        maxAge: 600,
        credentials: true,
    })
);

app.get("/", (c) => c.text("Auth Server is running!"));

app.all("/api/auth/*", (c) => auth.handler(c.req.raw));

const port = 4000;
console.log(`Auth server running on http://localhost:${port}`);

serve({
    fetch: app.fetch,
    port,
});
