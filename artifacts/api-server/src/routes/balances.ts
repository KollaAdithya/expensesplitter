import { Router } from "express";
import { db, expensesTable, expenseSplitsTable, participantsTable, groupsTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router = Router();

router.get("/groups/:groupId/balances", async (req, res) => {
  const groupId = parseInt(req.params.groupId);
  if (isNaN(groupId)) { res.status(400).json({ error: "Invalid group id" }); return; }

  const participants = await db.select().from(participantsTable).where(eq(participantsTable.groupId, groupId));
  const expenses = await db.select().from(expensesTable).where(eq(expensesTable.groupId, groupId));

  if (participants.length === 0) {
    res.json({ memberBalances: [], settlements: [] });
    return;
  }

  // Build net balance map: positive = owed money, negative = owes money
  const netBalance = new Map<number, number>();
  for (const p of participants) netBalance.set(p.id, 0);

  for (const expense of expenses) {
    const splits = await db.select().from(expenseSplitsTable).where(eq(expenseSplitsTable.expenseId, expense.id));
    const amount = parseFloat(expense.amount);
    const splitCount = splits.length;
    if (splitCount === 0) continue;

    const share = amount / splitCount;

    // Payer gets credited
    netBalance.set(expense.paidById, (netBalance.get(expense.paidById) ?? 0) + amount);

    // Each person in split owes their share
    for (const split of splits) {
      netBalance.set(split.participantId, (netBalance.get(split.participantId) ?? 0) - share);
    }
  }

  // Compute totalPaid per person
  const totalPaid = new Map<number, number>();
  const totalOwed = new Map<number, number>();
  for (const p of participants) {
    totalPaid.set(p.id, 0);
    totalOwed.set(p.id, 0);
  }

  for (const expense of expenses) {
    const splits = await db.select().from(expenseSplitsTable).where(eq(expenseSplitsTable.expenseId, expense.id));
    const amount = parseFloat(expense.amount);
    const splitCount = splits.length;
    if (splitCount === 0) continue;
    const share = amount / splitCount;

    totalPaid.set(expense.paidById, (totalPaid.get(expense.paidById) ?? 0) + amount);
    for (const split of splits) {
      totalOwed.set(split.participantId, (totalOwed.get(split.participantId) ?? 0) + share);
    }
  }

  const participantMap = new Map(participants.map(p => [p.id, p.name]));

  const memberBalances = participants.map(p => ({
    participantId: p.id,
    name: p.name,
    totalPaid: Math.round((totalPaid.get(p.id) ?? 0) * 100) / 100,
    totalOwed: Math.round((totalOwed.get(p.id) ?? 0) * 100) / 100,
    netBalance: Math.round((netBalance.get(p.id) ?? 0) * 100) / 100,
  }));

  // Debt simplification algorithm
  const balances = participants.map(p => ({
    id: p.id,
    name: p.name,
    balance: netBalance.get(p.id) ?? 0,
  }));

  const settlements: { fromId: number; fromName: string; toId: number; toName: string; amount: number }[] = [];

  const creditors = balances.filter(b => b.balance > 0.005).sort((a, b) => b.balance - a.balance);
  const debtors = balances.filter(b => b.balance < -0.005).sort((a, b) => a.balance - b.balance);

  let ci = 0, di = 0;
  const creditAmounts = creditors.map(c => c.balance);
  const debtAmounts = debtors.map(d => -d.balance);

  while (ci < creditors.length && di < debtors.length) {
    const settle = Math.min(creditAmounts[ci], debtAmounts[di]);
    if (settle > 0.005) {
      settlements.push({
        fromId: debtors[di].id,
        fromName: debtors[di].name,
        toId: creditors[ci].id,
        toName: creditors[ci].name,
        amount: Math.round(settle * 100) / 100,
      });
    }
    creditAmounts[ci] -= settle;
    debtAmounts[di] -= settle;
    if (creditAmounts[ci] < 0.005) ci++;
    if (debtAmounts[di] < 0.005) di++;
  }

  res.json({ memberBalances, settlements });
});

router.get("/groups/:groupId/summary", async (req, res) => {
  const groupId = parseInt(req.params.groupId);
  if (isNaN(groupId)) { res.status(400).json({ error: "Invalid group id" }); return; }

  const [group] = await db.select().from(groupsTable).where(eq(groupsTable.id, groupId));
  if (!group) { res.status(404).json({ error: "Group not found" }); return; }

  const participants = await db.select().from(participantsTable).where(eq(participantsTable.groupId, groupId));
  const expenses = await db.select().from(expensesTable).where(eq(expensesTable.groupId, groupId));

  const totalAmount = expenses.reduce((sum, e) => sum + parseFloat(e.amount), 0);

  const categoryMap = new Map<string, { total: number; count: number }>();
  for (const expense of expenses) {
    const cat = expense.category;
    if (!categoryMap.has(cat)) categoryMap.set(cat, { total: 0, count: 0 });
    const entry = categoryMap.get(cat)!;
    entry.total += parseFloat(expense.amount);
    entry.count += 1;
  }

  const categoryBreakdown = Array.from(categoryMap.entries()).map(([category, data]) => ({
    category,
    total: Math.round(data.total * 100) / 100,
    count: data.count,
  })).sort((a, b) => b.total - a.total);

  res.json({
    totalExpenses: Math.round(totalAmount * 100) / 100,
    totalAmount: Math.round(totalAmount * 100) / 100,
    participantCount: participants.length,
    expenseCount: expenses.length,
    categoryBreakdown,
  });
});

export default router;
