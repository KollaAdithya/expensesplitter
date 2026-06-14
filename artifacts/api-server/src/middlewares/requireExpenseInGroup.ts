import { type Request, type Response, type NextFunction } from "express";
import { db, expensesTable } from "@workspace/db";
import { and, eq } from "drizzle-orm";

export async function requireExpenseInGroup(
  req: Request,
  res: Response,
  next: NextFunction,
  expenseIdParam: string,
) {
  const expenseId = parseInt(expenseIdParam, 10);
  const rawGroupId = Array.isArray(req.params.groupId) ? req.params.groupId[0] : req.params.groupId;
  const groupId = parseInt(rawGroupId, 10);

  if (isNaN(expenseId) || isNaN(groupId)) {
    res.status(400).json({ error: "Invalid ids" });
    return;
  }

  const [expense] = await db
    .select({ id: expensesTable.id })
    .from(expensesTable)
    .where(and(eq(expensesTable.id, expenseId), eq(expensesTable.groupId, groupId)));

  if (!expense) {
    res.status(404).json({ error: "Expense not found" });
    return;
  }

  next();
}
