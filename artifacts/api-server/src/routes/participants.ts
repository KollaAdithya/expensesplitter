import { Router } from "express";
import { db, participantsTable, activityLogTable } from "@workspace/db";
import { eq, and } from "drizzle-orm";
import { z } from "zod";
import { requireGroupMember } from "../middlewares/requireGroupMember";

const router = Router();

router.param("groupId", requireGroupMember);

const participantInputSchema = z.object({
  name: z.string().min(1),
});

router.get("/groups/:groupId/participants", async (req, res) => {
  const groupId = parseInt(req.params.groupId);
  if (isNaN(groupId)) { res.status(400).json({ error: "Invalid group id" }); return; }

  const participants = await db.select().from(participantsTable).where(eq(participantsTable.groupId, groupId)).orderBy(participantsTable.createdAt);
  res.json(participants.map(p => ({ ...p, createdAt: p.createdAt.toISOString() })));
});

router.post("/groups/:groupId/participants", async (req, res) => {
  const groupId = parseInt(req.params.groupId);
  if (isNaN(groupId)) { res.status(400).json({ error: "Invalid group id" }); return; }

  const parsed = participantInputSchema.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: "Invalid input" }); return; }

  const [participant] = await db.insert(participantsTable).values({ groupId, name: parsed.data.name }).returning();

  await db.insert(activityLogTable).values({
    groupId,
    type: "member_added",
    description: `${parsed.data.name} joined the group`,
    metadata: { participantId: participant.id, name: parsed.data.name },
  });

  res.status(201).json({ ...participant, createdAt: participant.createdAt.toISOString() });
});

router.delete("/groups/:groupId/participants/:participantId", async (req, res) => {
  const groupId = parseInt(req.params.groupId);
  const participantId = parseInt(req.params.participantId);
  if (isNaN(groupId) || isNaN(participantId)) { res.status(400).json({ error: "Invalid ids" }); return; }

  const [removed] = await db.select().from(participantsTable).where(and(eq(participantsTable.id, participantId), eq(participantsTable.groupId, groupId)));
  if (removed) {
    await db.insert(activityLogTable).values({
      groupId,
      type: "member_removed",
      description: `${removed.name} was removed from the group`,
      metadata: { participantId, name: removed.name },
    });
  }

  await db.delete(participantsTable).where(and(eq(participantsTable.id, participantId), eq(participantsTable.groupId, groupId)));
  res.status(204).send();
});

export default router;
