import { cors } from "hono/cors";
import ssoRouter from "@/routes/sso/sso.index";
import { auth } from "@/utils/auth";
import createApp from "@/utils/create-app";
import { configureOpenApi } from "@/utils/open-api";
import env from "./utils/env";

const app = createApp();

configureOpenApi(app);

app.use("*", async (c, next) => {
  const session = await auth.api.getSession({ headers: c.req.raw.headers });

  if (!session) {
    c.set("user", null);
    c.set("session", null);
    await next();
    return;
  }

  c.set("user", session.user);
  c.set("session", session.session);
  await next();
});

app.on(["POST", "GET"], "/api/auth/*", (c) => {
  return auth.handler(c.req.raw);
});

const routes = [ssoRouter] as const;

routes.forEach((route) => {
  app.route("/api/v0", route);
});

app.use(
  "/api/auth/*",
  cors({
    origin: env.BETTER_AUTH_URL,
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["POST", "GET", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
    credentials: true,
  }),
);

app.on(["POST", "GET"], "/api/auth/*", (c) => auth.handler(c.req.raw));

export type AppType = (typeof routes)[number];
export default app;
