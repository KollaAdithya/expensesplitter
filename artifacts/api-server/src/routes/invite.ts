import { Router } from "express";
import { db, groupsTable, groupMembershipsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { randomBytes } from "crypto";
import { requireGroupMember } from "../middlewares/requireGroupMember";

const router = Router();

router.param("groupId", requireGroupMember);

router.get("/groups/:groupId/invite", async (req, res) => {
  const groupId = parseInt(req.params.groupId);
  if (isNaN(groupId)) { res.status(400).json({ error: "Invalid group id" }); return; }

  let [group] = await db.select().from(groupsTable).where(eq(groupsTable.id, groupId));
  if (!group) { res.status(404).json({ error: "Group not found" }); return; }

  if (!group.inviteToken) {
    const token = randomBytes(24).toString("hex");
    [group] = await db.update(groupsTable).set({ inviteToken: token }).where(eq(groupsTable.id, groupId)).returning();
  }

  const host = req.get("host") ?? "";
  const proto = req.get("x-forwarded-proto") ?? "https";
  const url = `${proto}://${host}/join/${group.inviteToken}`;
  res.json({ token: group.inviteToken!, url });
});

router.post("/groups/join/:token", async (req, res) => {
  const { token } = req.params;
  const [group] = await db.select().from(groupsTable).where(eq(groupsTable.inviteToken, token));
  if (!group) { res.status(404).json({ error: "Invalid invite token" }); return; }

  const userId = (req.user as { id: string }).id;
  await db.insert(groupMembershipsTable).values({ groupId: group.id, userId }).onConflictDoNothing();

  res.json({ ...group, createdAt: group.createdAt.toISOString() });
});

export default router;
