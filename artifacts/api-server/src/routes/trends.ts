import { Router } from "express";
import { db, expensesTable } from "@workspace/db";
import { eq, sql } from "drizzle-orm";
import { requireGroupMember } from "../middlewares/requireGroupMember";

const router = Router();

router.param("groupId", requireGroupMember);

router.get("/groups/:groupId/trends", async (req, res) => {
  const groupId = parseInt(req.params.groupId);
  if (isNaN(groupId)) {
    res.status(400).json({ error: "Invalid groupId" });
    return;
  }

  const rows = await db
    .select({
      month: sql<string>`to_char(${expensesTable.createdAt}, 'YYYY-MM')`,
      category: expensesTable.category,
      total: sql<number>`sum(${expensesTable.amount}::numeric)`,
      expenseCount: sql<number>`count(*)::int`,
    })
    .from(expensesTable)
    .where(eq(expensesTable.groupId, groupId))
    .groupBy(
      sql`to_char(${expensesTable.createdAt}, 'YYYY-MM')`,
      expensesTable.category,
    )
    .orderBy(sql`to_char(${expensesTable.createdAt}, 'YYYY-MM')`);

  const monthMap = new Map<
    string,
    { month: string; total: number; expenseCount: number; categoryBreakdown: { category: string; total: number }[] }
  >();

  for (const row of rows) {
    const m = row.month;
    if (!monthMap.has(m)) {
      monthMap.set(m, { month: m, total: 0, expenseCount: 0, categoryBreakdown: [] });
    }
    const entry = monthMap.get(m)!;
    const rowTotal = Number(row.total);
    entry.total += rowTotal;
    entry.expenseCount += Number(row.expenseCount);
    entry.categoryBreakdown.push({ category: row.category ?? "Other", total: rowTotal });
  }

  res.json({ monthly: Array.from(monthMap.values()) });
});

export default router;
