import { Router } from "express";
import { db, groupsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { z } from "zod";

const router = Router();

const groupInputSchema = z.object({
  name: z.string().min(1),
  emoji: z.string().optional().default("💰"),
  description: z.string().optional(),
});

router.get("/groups", async (req, res) => {
  const groups = await db.select().from(groupsTable).orderBy(groupsTable.createdAt);
  res.json(groups.map(g => ({
    ...g,
    createdAt: g.createdAt.toISOString(),
  })));
});

router.post("/groups", async (req, res) => {
  const parsed = groupInputSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid input" });
    return;
  }
  const [group] = await db.insert(groupsTable).values({
    name: parsed.data.name,
    emoji: parsed.data.emoji ?? "💰",
    description: parsed.data.description ?? null,
  }).returning();
  res.status(201).json({ ...group, createdAt: group.createdAt.toISOString() });
});

router.get("/groups/:groupId", async (req, res) => {
  const groupId = parseInt(req.params.groupId);
  if (isNaN(groupId)) { res.status(400).json({ error: "Invalid group id" }); return; }
  const [group] = await db.select().from(groupsTable).where(eq(groupsTable.id, groupId));
  if (!group) { res.status(404).json({ error: "Group not found" }); return; }
  res.json({ ...group, createdAt: group.createdAt.toISOString() });
});

router.delete("/groups/:groupId", async (req, res) => {
  const groupId = parseInt(req.params.groupId);
  if (isNaN(groupId)) { res.status(400).json({ error: "Invalid group id" }); return; }
  await db.delete(groupsTable).where(eq(groupsTable.id, groupId));
  res.status(204).send();
});

export default router;
