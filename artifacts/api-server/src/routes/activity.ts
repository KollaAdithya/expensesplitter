import { Router } from "express";
import { db, activityLogTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";
import { requireGroupMember } from "../middlewares/requireGroupMember";

const router = Router();

router.param("groupId", requireGroupMember);

router.get("/groups/:groupId/activity", async (req, res) => {
  const groupId = parseInt(req.params.groupId);
  if (isNaN(groupId)) { res.status(400).json({ error: "Invalid group id" }); return; }

  const limit = parseInt(req.query.limit as string) || 50;

  const entries = await db
    .select()
    .from(activityLogTable)
    .where(eq(activityLogTable.groupId, groupId))
    .orderBy(desc(activityLogTable.createdAt))
    .limit(limit);

  res.json(entries.map(e => ({
    id: e.id,
    groupId: e.groupId,
    type: e.type,
    description: e.description,
    metadata: e.metadata ?? {},
    createdAt: e.createdAt.toISOString(),
  })));
});

export default router;
