import { Router } from "express";
import { db, groupsTable, expensesTable, groupMembershipsTable } from "@workspace/db";
import { eq, inArray } from "drizzle-orm";

const router = Router();

router.get("/dashboard", async (req, res) => {
  const userId = (req.user as { id: string }).id;

  const memberships = await db
    .select({ groupId: groupMembershipsTable.groupId })
    .from(groupMembershipsTable)
    .where(eq(groupMembershipsTable.userId, userId));

  const groupIds = memberships.map((m) => m.groupId);

  if (groupIds.length === 0) {
    res.json({ totalGroups: 0, totalSpent: 0, totalExpenses: 0, groupSummaries: [] });
    return;
  }

  const groups = await db
    .select()
    .from(groupsTable)
    .where(inArray(groupsTable.id, groupIds))
    .orderBy(groupsTable.createdAt);

  const allExpenses = await db
    .select()
    .from(expensesTable)
    .where(inArray(expensesTable.groupId, groupIds));

  const totalSpent = allExpenses.reduce((sum, e) => sum + parseFloat(e.amount), 0);

  const groupSummaries = groups.map((group) => {
    const expenses = allExpenses.filter((e) => e.groupId === group.id);
    const totalAmount = expenses.reduce((sum, e) => sum + parseFloat(e.amount), 0);
    return {
      groupId: group.id,
      groupName: group.name,
      emoji: group.emoji,
      totalAmount: Math.round(totalAmount * 100) / 100,
      expenseCount: expenses.length,
    };
  });

  res.json({
    totalGroups: groups.length,
    totalSpent: Math.round(totalSpent * 100) / 100,
    totalExpenses: allExpenses.length,
    groupSummaries,
  });
});

export default router;
