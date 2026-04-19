import { integer, pgTable, text, uuid } from "drizzle-orm/pg-core";

export const userDetails = pgTable("userDetails", {
  id: uuid().defaultRandom().primaryKey(),
  age: integer().notNull(),
  bio: text(),
});
