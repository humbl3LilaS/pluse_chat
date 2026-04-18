import type {
  OpenAPIHono,
  RouteConfig,
  RouteHandler,
} from "@repo/validators/src/util/hono-zod";
import type { Schema } from "hono";
import type { PinoLogger } from "hono-pino";

export type AppBindings = {
  Variables: {
    // jwtToken: VTJwtPayload;
    logger: PinoLogger;
  };
};

export type AppOpenApi = OpenAPIHono<AppBindings>;

// eslint-disable-next-line ts/no-empty-object-type
export type AppOpenAPI<S extends Schema = {}> = OpenAPIHono<AppBindings, S>;

export type AppRouteHandler<R extends RouteConfig> = RouteHandler<
  R,
  AppBindings
>;
