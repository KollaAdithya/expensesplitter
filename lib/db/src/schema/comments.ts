import { pgTable, serial, integer, text, timestamp } from "drizzle-orm/pg-core";
import { expensesTable } from "./expenses";

export const expenseCommentsTable = pgTable("expense_comments", {
  id: serial("id").primaryKey(),
  expenseId: integer("expense_id").notNull().references(() => expensesTable.id, { onDelete: "cascade" }),
  authorName: text("author_name").notNull(),
  text: text("text").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export type ExpenseComment = typeof expenseCommentsTable.$inferSelect;
