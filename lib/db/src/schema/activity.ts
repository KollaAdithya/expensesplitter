import { pgTable, serial, integer, text, timestamp, jsonb } from "drizzle-orm/pg-core";
import { groupsTable } from "./groups";

export const activityLogTable = pgTable("activity_log", {
  id: serial("id").primaryKey(),
  groupId: integer("group_id").notNull().references(() => groupsTable.id, { onDelete: "cascade" }),
  type: text("type").notNull(), // expense_added | expense_edited | expense_deleted | payment_recorded | member_added | member_removed
  description: text("description").notNull(),
  metadata: jsonb("metadata"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export type ActivityLog = typeof activityLogTable.$inferSelect;
