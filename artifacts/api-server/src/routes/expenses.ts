import { Router } from "express";
import { db, expensesTable, expenseSplitsTable, participantsTable } from "@workspace/db";
import { eq, and, inArray } from "drizzle-orm";
import { z } from "zod";

const router = Router();

const expenseInputSchema = z.object({
  description: z.string().min(1),
  amount: z.number().min(0.01),
  paidById: z.number().int(),
  splitAmong: z.array(z.number().int()).min(1),
  category: z.string().optional().default("Other"),
});

router.get("/groups/:groupId/expenses", async (req, res) => {
  const groupId = parseInt(req.params.groupId);
  if (isNaN(groupId)) { res.status(400).json({ error: "Invalid group id" }); return; }

  const expenses = await db.select().from(expensesTable).where(eq(expensesTable.groupId, groupId)).orderBy(expensesTable.createdAt);

  if (expenses.length === 0) { res.json([]); return; }

  const expenseIds = expenses.map(e => e.id);
  const splits = await db.select().from(expenseSplitsTable).where(inArray(expenseSplitsTable.expenseId, expenseIds));

  const participants = await db.select().from(participantsTable).where(eq(participantsTable.groupId, groupId));
  const participantMap = new Map(participants.map(p => [p.id, p.name]));

  const splitMap = new Map<number, number[]>();
  for (const split of splits) {
    if (!splitMap.has(split.expenseId)) splitMap.set(split.expenseId, []);
    splitMap.get(split.expenseId)!.push(split.participantId);
  }

  const result = expenses.map(e => ({
    id: e.id,
    groupId: e.groupId,
    description: e.description,
    amount: parseFloat(e.amount),
    paidById: e.paidById,
    paidByName: participantMap.get(e.paidById) ?? "Unknown",
    splitAmong: splitMap.get(e.id) ?? [],
    category: e.category,
    createdAt: e.createdAt.toISOString(),
  }));

  res.json(result);
});

router.post("/groups/:groupId/expenses", async (req, res) => {
  const groupId = parseInt(req.params.groupId);
  if (isNaN(groupId)) { res.status(400).json({ error: "Invalid group id" }); return; }
  const parsed = expenseInputSchema.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: "Invalid input" }); return; }

  const { description, amount, paidById, splitAmong, category } = parsed.data;

  const [expense] = await db.insert(expensesTable).values({
    groupId,
    description,
    amount: amount.toString(),
    paidById,
    category: category ?? "Other",
  }).returning();

  if (splitAmong.length > 0) {
    await db.insert(expenseSplitsTable).values(
      splitAmong.map(participantId => ({ expenseId: expense.id, participantId }))
    );
  }

  const participants = await db.select().from(participantsTable).where(eq(participantsTable.groupId, groupId));
  const participantMap = new Map(participants.map(p => [p.id, p.name]));

  res.status(201).json({
    id: expense.id,
    groupId: expense.groupId,
    description: expense.description,
    amount: parseFloat(expense.amount),
    paidById: expense.paidById,
    paidByName: participantMap.get(expense.paidById) ?? "Unknown",
    splitAmong,
    category: expense.category,
    createdAt: expense.createdAt.toISOString(),
  });
});

router.delete("/groups/:groupId/expenses/:expenseId", async (req, res) => {
  const groupId = parseInt(req.params.groupId);
  const expenseId = parseInt(req.params.expenseId);
  if (isNaN(groupId) || isNaN(expenseId)) { res.status(400).json({ error: "Invalid ids" }); return; }
  await db.delete(expensesTable).where(and(eq(expensesTable.id, expenseId), eq(expensesTable.groupId, groupId)));
  res.status(204).send();
});

export default router;
