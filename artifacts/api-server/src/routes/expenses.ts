import { Router } from "express";
import { db, expensesTable, expenseSplitsTable, participantsTable, activityLogTable } from "@workspace/db";
import { eq, and, inArray, ilike, gte, lte } from "drizzle-orm";
import { z } from "zod";
import { notifyGroupMembers } from "./notifications";
import { requireGroupMember } from "../middlewares/requireGroupMember";

const router = Router();

router.param("groupId", requireGroupMember);

const expenseInputSchema = z.object({
  description: z.string().min(1),
  amount: z.number().min(0.01),
  paidById: z.number().int(),
  splitAmong: z.array(z.number().int()).min(1),
  splitType: z.enum(["equal", "exact", "percentage"]).optional().default("equal"),
  splitAmounts: z.record(z.string(), z.number()).optional(),
  category: z.string().optional().default("Other"),
  notes: z.string().optional(),
  expenseDate: z.string().optional(),
  recurrence: z.enum(["none", "weekly", "monthly"]).optional().default("none"),
  receiptUrl: z.string().optional(),
});

async function buildExpenseResponse(expense: typeof expensesTable.$inferSelect, splits: { participantId: number; customAmount: string | null }[], participantMap: Map<number, string>) {
  const splitAmong = splits.map(s => s.participantId);
  const splitAmounts: Record<string, number> = {};
  for (const s of splits) {
    if (s.customAmount != null) {
      splitAmounts[s.participantId.toString()] = parseFloat(s.customAmount);
    }
  }
  return {
    id: expense.id,
    groupId: expense.groupId,
    description: expense.description,
    amount: parseFloat(expense.amount),
    paidById: expense.paidById,
    paidByName: participantMap.get(expense.paidById) ?? "Unknown",
    splitAmong,
    splitAmounts,
    category: expense.category,
    splitType: expense.splitType,
    notes: expense.notes ?? null,
    expenseDate: expense.expenseDate ?? null,
    recurrence: expense.recurrence ?? "none",
    receiptUrl: expense.receiptUrl ?? null,
    createdAt: expense.createdAt.toISOString(),
  };
}

/**
 * Sanitize a value for safe inclusion in a CSV cell.
 *
 * Two threats are addressed:
 *   1. Formula injection — spreadsheet apps (Excel, LibreOffice, Google Sheets)
 *      treat cells that begin with =, +, -, @, \t, or \r as formulas even after
 *      CSV parsing.  We prefix such values with a single quote so the cell is
 *      stored as plain text.  The quote is visible in the formula bar but NOT in
 *      the rendered cell, which is the standard defence recommended by OWASP.
 *   2. Structural injection — unquoted fields allow embedded commas and newlines
 *      to split the row.  We always double-quote string fields and escape any
 *      embedded double-quotes by doubling them.
 */
function sanitizeCsvCell(value: string): string {
  const FORMULA_PREFIXES = ["=", "+", "-", "@", "\t", "\r"];
  let sanitized = value;
  if (FORMULA_PREFIXES.some(p => sanitized.startsWith(p))) {
    sanitized = "'" + sanitized;
  }
  // Always wrap in double-quotes and escape embedded double-quotes
  return `"${sanitized.replace(/"/g, '""')}"`;
}

// CSV export must come BEFORE the /:expenseId routes to avoid route shadowing
router.get("/groups/:groupId/expenses/export", async (req, res) => {
  const groupId = parseInt(req.params.groupId);
  if (isNaN(groupId)) { res.status(400).json({ error: "Invalid group id" }); return; }

  const expenses = await db.select().from(expensesTable).where(eq(expensesTable.groupId, groupId)).orderBy(expensesTable.createdAt);
  const participants = await db.select().from(participantsTable).where(eq(participantsTable.groupId, groupId));
  const participantMap = new Map(participants.map(p => [p.id, p.name]));

  let expenseIds = expenses.map(e => e.id);
  let splits: { expenseId: number; participantId: number }[] = [];
  if (expenseIds.length > 0) {
    splits = await db.select({ expenseId: expenseSplitsTable.expenseId, participantId: expenseSplitsTable.participantId })
      .from(expenseSplitsTable)
      .where(inArray(expenseSplitsTable.expenseId, expenseIds));
  }

  const splitMap = new Map<number, number[]>();
  for (const s of splits) {
    if (!splitMap.has(s.expenseId)) splitMap.set(s.expenseId, []);
    splitMap.get(s.expenseId)!.push(s.participantId);
  }

  const rows = [
    ["Date", "Description", "Category", "Amount", "Paid By", "Split Among", "Split Type", "Notes"].join(","),
    ...expenses.map(e => {
      const splitNames = (splitMap.get(e.id) ?? []).map(id => participantMap.get(id) ?? id.toString()).join("; ");
      return [
        new Date(e.createdAt).toISOString().split("T")[0],
        sanitizeCsvCell(e.description),
        sanitizeCsvCell(e.category ?? ""),
        parseFloat(e.amount).toFixed(2),
        sanitizeCsvCell(participantMap.get(e.paidById) ?? ""),
        sanitizeCsvCell(splitNames),
        sanitizeCsvCell(e.splitType ?? ""),
        sanitizeCsvCell(e.notes ?? ""),
      ].join(",");
    }),
  ].join("\n");

  res.setHeader("Content-Type", "text/csv");
  res.setHeader("Content-Disposition", `attachment; filename="expenses-group-${groupId}.csv"`);
  res.send(rows);
});

router.get("/groups/:groupId/expenses", async (req, res) => {
  const groupId = parseInt(req.params.groupId);
  if (isNaN(groupId)) { res.status(400).json({ error: "Invalid group id" }); return; }

  const { category, paidById, search, from, to } = req.query;

  let query = db.select().from(expensesTable).where(eq(expensesTable.groupId, groupId)).$dynamic();

  const conditions = [eq(expensesTable.groupId, groupId)];
  if (category && typeof category === "string") conditions.push(eq(expensesTable.category, category));
  if (paidById) {
    const paidByIdNum = parseInt(paidById as string);
    if (!isNaN(paidByIdNum)) conditions.push(eq(expensesTable.paidById, paidByIdNum));
  }
  if (search && typeof search === "string") conditions.push(ilike(expensesTable.description, `%${search}%`));
  if (from && typeof from === "string") {
    const fromDate = new Date(from);
    if (!isNaN(fromDate.getTime())) conditions.push(gte(expensesTable.createdAt, fromDate));
  }
  if (to && typeof to === "string") {
    const toDate = new Date(to);
    if (!isNaN(toDate.getTime())) conditions.push(lte(expensesTable.createdAt, toDate));
  }

  const expenses = await db.select().from(expensesTable)
    .where(and(...conditions))
    .orderBy(expensesTable.createdAt);

  if (expenses.length === 0) { res.json([]); return; }

  const expenseIds = expenses.map(e => e.id);
  const splits = await db.select().from(expenseSplitsTable).where(inArray(expenseSplitsTable.expenseId, expenseIds));
  const participants = await db.select().from(participantsTable).where(eq(participantsTable.groupId, groupId));
  const participantMap = new Map(participants.map(p => [p.id, p.name]));

  const splitMap = new Map<number, { participantId: number; customAmount: string | null }[]>();
  for (const s of splits) {
    if (!splitMap.has(s.expenseId)) splitMap.set(s.expenseId, []);
    splitMap.get(s.expenseId)!.push({ participantId: s.participantId, customAmount: s.customAmount });
  }

  res.json(await Promise.all(expenses.map(e => buildExpenseResponse(e, splitMap.get(e.id) ?? [], participantMap))));
});

router.post("/groups/:groupId/expenses", async (req, res) => {
  const groupId = parseInt(req.params.groupId);
  if (isNaN(groupId)) { res.status(400).json({ error: "Invalid group id" }); return; }

  const parsed = expenseInputSchema.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: "Invalid input" }); return; }

  const { description, amount, paidById, splitAmong, splitType, splitAmounts, category, notes, expenseDate, recurrence, receiptUrl } = parsed.data;

  const [expense] = await db.insert(expensesTable).values({
    groupId,
    description,
    amount: amount.toString(),
    paidById,
    category: category ?? "Other",
    splitType: splitType ?? "equal",
    notes: notes ?? null,
    expenseDate: expenseDate ?? null,
    recurrence: recurrence ?? "none",
    receiptUrl: receiptUrl ?? null,
  }).returning();

  const splitValues = splitAmong.map(participantId => {
    let customAmount: string | null = null;
    if (splitType === "exact" && splitAmounts?.[participantId.toString()] != null) {
      customAmount = splitAmounts[participantId.toString()].toString();
    } else if (splitType === "percentage" && splitAmounts?.[participantId.toString()] != null) {
      customAmount = ((splitAmounts[participantId.toString()] / 100) * amount).toString();
    } else if (splitType === "equal") {
      customAmount = (amount / splitAmong.length).toString();
    }
    return { expenseId: expense.id, participantId, customAmount };
  });

  await db.insert(expenseSplitsTable).values(splitValues);

  const participants = await db.select().from(participantsTable).where(eq(participantsTable.groupId, groupId));
  const participantMap = new Map(participants.map(p => [p.id, p.name]));

  await db.insert(activityLogTable).values({
    groupId,
    type: "expense_added",
    description: `${participantMap.get(paidById) ?? "Someone"} added "${description}" ($${amount.toFixed(2)})`,
    metadata: { expenseId: expense.id, amount, paidById, description },
  });
  notifyGroupMembers(groupId, "expense_added", `💸 ${participantMap.get(paidById) ?? "Someone"} added "${description}" ($${amount.toFixed(2)})`, (req as any).user?.id);

  const splits = await db.select().from(expenseSplitsTable).where(eq(expenseSplitsTable.expenseId, expense.id));
  res.status(201).json(await buildExpenseResponse(expense, splits, participantMap));
});

router.put("/groups/:groupId/expenses/:expenseId", async (req, res) => {
  const groupId = parseInt(req.params.groupId);
  const expenseId = parseInt(req.params.expenseId);
  if (isNaN(groupId) || isNaN(expenseId)) { res.status(400).json({ error: "Invalid ids" }); return; }

  const parsed = expenseInputSchema.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: "Invalid input" }); return; }

  const { description, amount, paidById, splitAmong, splitType, splitAmounts, category, notes, expenseDate, recurrence, receiptUrl } = parsed.data;

  const [expense] = await db.update(expensesTable).set({
    description,
    amount: amount.toString(),
    paidById,
    category: category ?? "Other",
    splitType: splitType ?? "equal",
    notes: notes ?? null,
    expenseDate: expenseDate ?? null,
    recurrence: recurrence ?? "none",
    receiptUrl: receiptUrl ?? null,
  }).where(and(eq(expensesTable.id, expenseId), eq(expensesTable.groupId, groupId))).returning();

  if (!expense) { res.status(404).json({ error: "Expense not found" }); return; }

  await db.delete(expenseSplitsTable).where(eq(expenseSplitsTable.expenseId, expenseId));

  const splitValues = splitAmong.map(participantId => {
    let customAmount: string | null = null;
    if (splitType === "exact" && splitAmounts?.[participantId.toString()] != null) {
      customAmount = splitAmounts[participantId.toString()].toString();
    } else if (splitType === "percentage" && splitAmounts?.[participantId.toString()] != null) {
      customAmount = ((splitAmounts[participantId.toString()] / 100) * amount).toString();
    } else if (splitType === "equal") {
      customAmount = (amount / splitAmong.length).toString();
    }
    return { expenseId: expense.id, participantId, customAmount };
  });

  await db.insert(expenseSplitsTable).values(splitValues);

  const participants = await db.select().from(participantsTable).where(eq(participantsTable.groupId, groupId));
  const participantMap = new Map(participants.map(p => [p.id, p.name]));

  await db.insert(activityLogTable).values({
    groupId,
    type: "expense_edited",
    description: `"${description}" was updated ($${amount.toFixed(2)})`,
    metadata: { expenseId, amount, description },
  });
  notifyGroupMembers(groupId, "expense_edited", `✏️ "${description}" was updated ($${amount.toFixed(2)})`, (req as any).user?.id);

  const splits = await db.select().from(expenseSplitsTable).where(eq(expenseSplitsTable.expenseId, expenseId));
  res.json(await buildExpenseResponse(expense, splits, participantMap));
});

router.delete("/groups/:groupId/expenses/:expenseId", async (req, res) => {
  const groupId = parseInt(req.params.groupId);
  const expenseId = parseInt(req.params.expenseId);
  if (isNaN(groupId) || isNaN(expenseId)) { res.status(400).json({ error: "Invalid ids" }); return; }

  const [deleted] = await db.select().from(expensesTable).where(and(eq(expensesTable.id, expenseId), eq(expensesTable.groupId, groupId)));
  if (deleted) {
    await db.insert(activityLogTable).values({
      groupId,
      type: "expense_deleted",
      description: `Expense "${deleted.description}" was deleted`,
      metadata: { expenseId, description: deleted.description },
    });
    notifyGroupMembers(groupId, "expense_deleted", `🗑️ Expense "${deleted.description}" was deleted`, (req as any).user?.id);
  }

  await db.delete(expensesTable).where(and(eq(expensesTable.id, expenseId), eq(expensesTable.groupId, groupId)));
  res.status(204).send();
});

export default router;
