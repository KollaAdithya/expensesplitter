import { Router } from "express";
import { db, groupsTable, expensesTable, participantsTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router = Router();

router.get("/dashboard", async (req, res) => {
  const groups = await db.select().from(groupsTable).orderBy(groupsTable.createdAt);
  const allExpenses = await db.select().from(expensesTable);

  const totalSpent = allExpenses.reduce((sum, e) => sum + parseFloat(e.amount), 0);

  const groupSummaries = await Promise.all(groups.map(async (group) => {
    const expenses = allExpenses.filter(e => e.groupId === group.id);
    const totalAmount = expenses.reduce((sum, e) => sum + parseFloat(e.amount), 0);
    return {
      groupId: group.id,
      groupName: group.name,
      emoji: group.emoji,
      totalAmount: Math.round(totalAmount * 100) / 100,
      expenseCount: expenses.length,
    };
  }));

  res.json({
    totalGroups: groups.length,
    totalSpent: Math.round(totalSpent * 100) / 100,
    totalExpenses: allExpenses.length,
    groupSummaries,
  });
});

export default router;
