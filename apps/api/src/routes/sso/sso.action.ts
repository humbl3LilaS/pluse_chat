import type { VTSignUpSchema } from "@repo/validators/src/sso";
import type { TActionResponse } from "@/types/util.types";
import { DrizzleQueryError } from "drizzle-orm";
import { db } from "@/db/drizzle";
import { users } from "@/db/schema";
import { HttpStatus } from "@/types/util.types";
import { hashPassword } from "@/util/password";

export const signUp = async (
  payload: VTSignUpSchema,
): TActionResponse<string, 201 | 400 | 500> => {
  try {
    const hashedPassword = await hashPassword(payload.password);

    const [data] = await db
      .insert(users)
      .values({
        email: payload.email,
        name: payload.name,
        age: payload.age,
        password: hashedPassword,
      })
      .returning();

    if (!data) {
      return {
        status: HttpStatus.BadRequest,
        message: "Bad Request",
      };
    }

    // const token = await generateJWTToken({
    //   userid: data.id,
    //   email: data.email,
    //   role: data.role,
    // });

    return {
      status: HttpStatus.Created,
      data: "Success",
    };
  }
  catch (error) {
    if (error instanceof DrizzleQueryError) {
      if (
        error.cause
        && "code" in error.cause
        && error.cause.code === "23505"
      ) {
        return {
          status: 400,
          message: `Bad Request: User with email ${payload.email} already exist.`,
        };
      }
      return {
        status: 400,
        message: "Error during sign-in process.",
      };
    }
    return {
      status: HttpStatus.InternalServerError,
      message: "Failed to Sign Up User.",
    };
  }
};
