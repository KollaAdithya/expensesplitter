import { pgTable, serial, integer, numeric, text, timestamp } from "drizzle-orm/pg-core";
import { groupsTable } from "./groups";
import { participantsTable } from "./participants";

export const paymentsTable = pgTable("payments", {
  id: serial("id").primaryKey(),
  groupId: integer("group_id").notNull().references(() => groupsTable.id, { onDelete: "cascade" }),
  fromId: integer("from_id").notNull().references(() => participantsTable.id, { onDelete: "cascade" }),
  toId: integer("to_id").notNull().references(() => participantsTable.id, { onDelete: "cascade" }),
  amount: numeric("amount", { precision: 10, scale: 2 }).notNull(),
  note: text("note"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export type Payment = typeof paymentsTable.$inferSelect;
