import { pgTable, serial, integer, varchar, timestamp, unique } from "drizzle-orm/pg-core";
import { groupsTable } from "./groups";
import { usersTable } from "./auth";

export const groupMembershipsTable = pgTable(
  "group_memberships",
  {
    id: serial("id").primaryKey(),
    groupId: integer("group_id")
      .notNull()
      .references(() => groupsTable.id, { onDelete: "cascade" }),
    userId: varchar("user_id")
      .notNull()
      .references(() => usersTable.id, { onDelete: "cascade" }),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (t) => [unique().on(t.groupId, t.userId)],
);
