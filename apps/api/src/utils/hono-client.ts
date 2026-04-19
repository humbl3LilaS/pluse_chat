import type { AppType } from "..";

import { hc } from "hono/client";
import env from "./env";

// TODO: Replace with baseURL
export const honoClient = hc<AppType>(env.BASE_URL, {
  init: {
    credentials: "include",
  },
});
