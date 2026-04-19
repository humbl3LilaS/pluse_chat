import type { ZodObject } from "@repo/validators/src/utils/zod";
import type { AppOpenApi } from "@/types/app.types";
import type { ZodIssue, ZodSchema } from "@/types/util.types";
import { swaggerUI } from "@hono/swagger-ui";
import { z as honoZod } from "@repo/validators/src/utils/hono-zod";
import { Scalar } from "@scalar/hono-api-reference";
import packageJSON from "../../package.json";

export const configureOpenApi = (app: AppOpenApi) => {
  app.doc("/doc", {
    openapi: "3.0.0",
    info: {
      version: packageJSON.version,
      title: "Endpoints for POS System.",
    },
  });

  app.get("/swagger", swaggerUI({ url: "/doc" }));
  app.get("/scalar", Scalar({ url: "/doc" }));
};

export const createSuccessResponse = <T extends ZodObject | ZodSchema>(
  schema: T,
) => {
  return honoZod.object({
    success: honoZod.literal(true),
    data: schema,
  });
};

export const failedResponse = honoZod.object({
  success: honoZod.literal(false),
  message: honoZod.string(),
});

export const jsonContent = <T extends ZodSchema>(
  schema: T,
  description: string,
) => {
  return {
    content: {
      "application/json": {
        schema,
      },
    },
    description,
  };
};

export const createValidationErrorSchema = <T extends ZodSchema>(schema: T) => {
  const { error } = schema.safeParse({});

  const example = error
    ? {
        name: error.name,
        issues: error.issues.map((issue: ZodIssue) => ({
          code: issue.code,
          path: issue.path,
          message: issue.message,
        })),
      }
    : {
        name: "honoZododError",
        issues: [
          {
            code: "invalid_type",
            path: ["fieldName"],
            message: "Expected string, received undefined",
          },
        ],
      };

  return honoZod.object({
    success: honoZod.boolean().openapi({
      example: false,
    }),
    error: honoZod
      .object({
        issues: honoZod.array(
          honoZod.object({
            code: honoZod.string(),
            path: honoZod.array(
              honoZod.union([honoZod.string(), honoZod.number()]),
            ),
            message: honoZod.string().optional(),
          }),
        ),
        name: honoZod.string(),
      })
      .openapi({
        example,
      }),
  });
};
