import { Router } from "express";
import { db, groupsTable, groupMembershipsTable } from "@workspace/db";
import { eq, isNull, inArray, and } from "drizzle-orm";
import { z } from "zod";
import { requireGroupMember } from "../middlewares/requireGroupMember";

const router = Router();

router.param("groupId", requireGroupMember);

const SUPPORTED_CURRENCIES = ["USD","EUR","GBP","JPY","CAD","AUD","INR","MXN","BRL","SGD","CHF","HKD","KRW","SEK","NOK","DKK","NZD","ZAR","AED","THB"];

const groupInputSchema = z.object({
  name: z.string().min(1),
  emoji: z.string().optional().default("💰"),
  description: z.string().optional(),
  currency: z.enum(SUPPORTED_CURRENCIES as [string, ...string[]]).optional().default("USD"),
});

const groupPatchSchema = z.object({
  simplifyDebts: z.boolean().optional(),
  currency: z.enum(SUPPORTED_CURRENCIES as [string, ...string[]]).optional(),
});

router.get("/groups", async (req, res) => {
  const includeArchived = req.query.includeArchived === "true";
  const userId = (req.user as { id: string }).id;

  const memberships = await db
    .select({ groupId: groupMembershipsTable.groupId })
    .from(groupMembershipsTable)
    .where(eq(groupMembershipsTable.userId, userId));

  const groupIds = memberships.map((m) => m.groupId);

  if (groupIds.length === 0) {
    res.json([]);
    return;
  }

  const groups = includeArchived
    ? await db.select().from(groupsTable).where(inArray(groupsTable.id, groupIds)).orderBy(groupsTable.createdAt)
    : await db.select().from(groupsTable).where(and(inArray(groupsTable.id, groupIds), isNull(groupsTable.archivedAt))).orderBy(groupsTable.createdAt);

  res.json(groups.map((g) => ({
    ...g,
    createdAt: g.createdAt.toISOString(),
    archivedAt: g.archivedAt?.toISOString() ?? null,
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
    currency: parsed.data.currency ?? "USD",
  }).returning();

  const userId = (req.user as { id: string }).id;
  await db.insert(groupMembershipsTable).values({ groupId: group.id, userId });

  res.status(201).json({ ...group, createdAt: group.createdAt.toISOString(), archivedAt: null });
});

router.get("/groups/:groupId", async (req, res) => {
  const groupId = parseInt(req.params.groupId);
  if (isNaN(groupId)) { res.status(400).json({ error: "Invalid group id" }); return; }
  const [group] = await db.select().from(groupsTable).where(eq(groupsTable.id, groupId));
  if (!group) { res.status(404).json({ error: "Group not found" }); return; }
  res.json({ ...group, createdAt: group.createdAt.toISOString(), archivedAt: group.archivedAt?.toISOString() ?? null });
});

router.patch("/groups/:groupId", async (req, res) => {
  const groupId = parseInt(req.params.groupId);
  if (isNaN(groupId)) { res.status(400).json({ error: "Invalid group id" }); return; }
  const parsed = groupPatchSchema.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: "Invalid input" }); return; }
  const [group] = await db.update(groupsTable).set(parsed.data).where(eq(groupsTable.id, groupId)).returning();
  if (!group) { res.status(404).json({ error: "Group not found" }); return; }
  res.json({ ...group, createdAt: group.createdAt.toISOString(), archivedAt: group.archivedAt?.toISOString() ?? null });
});

router.patch("/groups/:groupId/archive", async (req, res) => {
  const groupId = parseInt(req.params.groupId);
  if (isNaN(groupId)) { res.status(400).json({ error: "Invalid group id" }); return; }
  const [group] = await db.update(groupsTable).set({ archivedAt: new Date() }).where(eq(groupsTable.id, groupId)).returning();
  if (!group) { res.status(404).json({ error: "Group not found" }); return; }
  res.json({ ...group, createdAt: group.createdAt.toISOString(), archivedAt: group.archivedAt?.toISOString() ?? null });
});

router.patch("/groups/:groupId/unarchive", async (req, res) => {
  const groupId = parseInt(req.params.groupId);
  if (isNaN(groupId)) { res.status(400).json({ error: "Invalid group id" }); return; }
  const [group] = await db.update(groupsTable).set({ archivedAt: null }).where(eq(groupsTable.id, groupId)).returning();
  if (!group) { res.status(404).json({ error: "Group not found" }); return; }
  res.json({ ...group, createdAt: group.createdAt.toISOString(), archivedAt: group.archivedAt?.toISOString() ?? null });
});

router.delete("/groups/:groupId", async (req, res) => {
  const groupId = parseInt(req.params.groupId);
  if (isNaN(groupId)) { res.status(400).json({ error: "Invalid group id" }); return; }
  await db.delete(groupsTable).where(eq(groupsTable.id, groupId));
  res.status(204).send();
});

export default router;
