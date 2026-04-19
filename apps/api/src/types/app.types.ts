import type {
  OpenAPIHono,
  RouteConfig,
  RouteHandler,
} from "@repo/validators/src/utils/hono-zod";
import type { Schema } from "hono";
import type { PinoLogger } from "hono-pino";
import type { auth } from "@/utils/auth";

export type Session = typeof auth.$Infer.Session.session;
export type User = typeof auth.$Infer.Session.user;

export type AppBindings = {
  Variables: {
    // jwtToken: VTJwtPayload;
    logger: PinoLogger;
    user: User | null;
    session: Session | null;
  };
};

export type AppOpenApi = OpenAPIHono<AppBindings>;

// eslint-disable-next-line ts/no-empty-object-type
export type AppOpenAPI<S extends Schema = {}> = OpenAPIHono<AppBindings, S>;

export type AppRouteHandler<R extends RouteConfig> = RouteHandler<
  R,
  AppBindings
>;
