import { Router } from "express";
import { db, expensesTable, expenseSplitsTable, participantsTable, groupsTable, paymentsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { requireGroupMember } from "../middlewares/requireGroupMember";

const router = Router();

router.param("groupId", requireGroupMember);

// Raw (non-simplified): each debtor pays each creditor proportionally, no netting
function rawSettlements(balances: { id: number; name: string; balance: number }[]) {
  const settlements: { fromId: number; fromName: string; toId: number; toName: string; amount: number }[] = [];
  const debtors = balances.filter(b => b.balance < -0.005);
  const creditors = balances.filter(b => b.balance > 0.005);
  for (const d of debtors) {
    for (const c of creditors) {
      const share = Math.round((-d.balance * c.balance / creditors.reduce((s, x) => s + x.balance, 0)) * 100) / 100;
      if (share > 0.005) {
        settlements.push({ fromId: d.id, fromName: d.name, toId: c.id, toName: c.name, amount: share });
      }
    }
  }
  return settlements;
}

function simplifyDebts(balances: { id: number; name: string; balance: number }[]) {
  const settlements: { fromId: number; fromName: string; toId: number; toName: string; amount: number }[] = [];
  const creditors = balances.filter(b => b.balance > 0.005).sort((a, b) => b.balance - a.balance);
  const debtors = balances.filter(b => b.balance < -0.005).sort((a, b) => a.balance - b.balance);
  const creditAmounts = creditors.map(c => c.balance);
  const debtAmounts = debtors.map(d => -d.balance);

  let ci = 0, di = 0;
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
  return settlements;
}

router.get("/groups/:groupId/balances", async (req, res) => {
  const groupId = parseInt(req.params.groupId);
  if (isNaN(groupId)) { res.status(400).json({ error: "Invalid group id" }); return; }

  const [group] = await db.select().from(groupsTable).where(eq(groupsTable.id, groupId));
  if (!group) { res.status(404).json({ error: "Group not found" }); return; }

  const participants = await db.select().from(participantsTable).where(eq(participantsTable.groupId, groupId));
  if (participants.length === 0) { res.json({ memberBalances: [], settlements: [] }); return; }

  const expenses = await db.select().from(expensesTable).where(eq(expensesTable.groupId, groupId));
  const payments = await db.select().from(paymentsTable).where(eq(paymentsTable.groupId, groupId));

  // Build net balance: positive = owed money, negative = owes money
  const netBalance = new Map<number, number>();
  const totalPaid = new Map<number, number>();
  const totalOwed = new Map<number, number>();
  for (const p of participants) {
    netBalance.set(p.id, 0);
    totalPaid.set(p.id, 0);
    totalOwed.set(p.id, 0);
  }

  // Process expenses
  for (const expense of expenses) {
    const splits = await db.select().from(expenseSplitsTable).where(eq(expenseSplitsTable.expenseId, expense.id));
    const amount = parseFloat(expense.amount);
    if (splits.length === 0) continue;

    totalPaid.set(expense.paidById, (totalPaid.get(expense.paidById) ?? 0) + amount);
    netBalance.set(expense.paidById, (netBalance.get(expense.paidById) ?? 0) + amount);

    for (const split of splits) {
      let share: number;
      if (split.customAmount != null) {
        share = parseFloat(split.customAmount);
      } else {
        share = amount / splits.length;
      }
      totalOwed.set(split.participantId, (totalOwed.get(split.participantId) ?? 0) + share);
      netBalance.set(split.participantId, (netBalance.get(split.participantId) ?? 0) - share);
    }
  }

  // Factor in recorded payments: payer (fromId) reduces their debt, receiver (toId) reduces what they're owed
  for (const payment of payments) {
    const amt = parseFloat(payment.amount);
    netBalance.set(payment.fromId, (netBalance.get(payment.fromId) ?? 0) + amt);
    netBalance.set(payment.toId, (netBalance.get(payment.toId) ?? 0) - amt);
  }

  const memberBalances = participants.map(p => ({
    participantId: p.id,
    name: p.name,
    totalPaid: Math.round((totalPaid.get(p.id) ?? 0) * 100) / 100,
    totalOwed: Math.round((totalOwed.get(p.id) ?? 0) * 100) / 100,
    netBalance: Math.round((netBalance.get(p.id) ?? 0) * 100) / 100,
  }));

  const balancesForSettlement = participants.map(p => ({
    id: p.id,
    name: p.name,
    balance: netBalance.get(p.id) ?? 0,
  }));

  const settlements = group.simplifyDebts
    ? simplifyDebts(balancesForSettlement)
    : rawSettlements(balancesForSettlement);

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
    if (!categoryMap.has(expense.category)) categoryMap.set(expense.category, { total: 0, count: 0 });
    const entry = categoryMap.get(expense.category)!;
    entry.total += parseFloat(expense.amount);
    entry.count += 1;
  }

  const categoryBreakdown = Array.from(categoryMap.entries())
    .map(([category, data]) => ({ category, total: Math.round(data.total * 100) / 100, count: data.count }))
    .sort((a, b) => b.total - a.total);

  res.json({
    totalExpenses: Math.round(totalAmount * 100) / 100,
    totalAmount: Math.round(totalAmount * 100) / 100,
    participantCount: participants.length,
    expenseCount: expenses.length,
    categoryBreakdown,
  });
});

export default router;
