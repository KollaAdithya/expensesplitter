import { Router } from "express";
import { db, paymentsTable, participantsTable, activityLogTable } from "@workspace/db";
import { eq, and } from "drizzle-orm";
import { z } from "zod";
import { notifyGroupMembers } from "./notifications";
import { requireGroupMember } from "../middlewares/requireGroupMember";

const router = Router();

router.param("groupId", requireGroupMember);

const paymentInputSchema = z.object({
  fromId: z.number().int(),
  toId: z.number().int(),
  amount: z.number().min(0.01),
  note: z.string().optional(),
});

async function buildPaymentResponse(payment: typeof paymentsTable.$inferSelect, participants: typeof participantsTable.$inferSelect[]) {
  const pm = new Map(participants.map(p => [p.id, p.name]));
  return {
    id: payment.id,
    groupId: payment.groupId,
    fromId: payment.fromId,
    fromName: pm.get(payment.fromId) ?? "Unknown",
    toId: payment.toId,
    toName: pm.get(payment.toId) ?? "Unknown",
    amount: parseFloat(payment.amount),
    note: payment.note ?? null,
    createdAt: payment.createdAt.toISOString(),
  };
}

router.get("/groups/:groupId/payments", async (req, res) => {
  const groupId = parseInt(req.params.groupId);
  if (isNaN(groupId)) { res.status(400).json({ error: "Invalid group id" }); return; }

  const payments = await db.select().from(paymentsTable).where(eq(paymentsTable.groupId, groupId)).orderBy(paymentsTable.createdAt);
  const participants = await db.select().from(participantsTable).where(eq(participantsTable.groupId, groupId));

  res.json(await Promise.all(payments.map(p => buildPaymentResponse(p, participants))));
});

router.post("/groups/:groupId/payments", async (req, res) => {
  const groupId = parseInt(req.params.groupId);
  if (isNaN(groupId)) { res.status(400).json({ error: "Invalid group id" }); return; }

  const parsed = paymentInputSchema.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: "Invalid input" }); return; }

  const { fromId, toId, amount, note } = parsed.data;

  const participants = await db.select().from(participantsTable).where(eq(participantsTable.groupId, groupId));
  const pm = new Map(participants.map(p => [p.id, p.name]));

  const [payment] = await db.insert(paymentsTable).values({
    groupId,
    fromId,
    toId,
    amount: amount.toString(),
    note: note ?? null,
  }).returning();

  await db.insert(activityLogTable).values({
    groupId,
    type: "payment_recorded",
    description: `${pm.get(fromId) ?? "Someone"} paid ${pm.get(toId) ?? "someone"} $${amount.toFixed(2)}`,
    metadata: { fromId, toId, amount, paymentId: payment.id },
  });
  notifyGroupMembers(groupId, "payment_recorded", `🤝 ${pm.get(fromId) ?? "Someone"} paid ${pm.get(toId) ?? "someone"} $${amount.toFixed(2)}`, (req as any).user?.id);

  res.status(201).json(await buildPaymentResponse(payment, participants));
});

router.delete("/groups/:groupId/payments/:paymentId", async (req, res) => {
  const groupId = parseInt(req.params.groupId);
  const paymentId = parseInt(req.params.paymentId);
  if (isNaN(groupId) || isNaN(paymentId)) { res.status(400).json({ error: "Invalid ids" }); return; }

  await db.delete(paymentsTable).where(and(eq(paymentsTable.id, paymentId), eq(paymentsTable.groupId, groupId)));
  res.status(204).send();
});

export default router;
