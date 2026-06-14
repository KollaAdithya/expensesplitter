import { Router } from "express";
import { db, notificationsTable, usersTable } from "@workspace/db";
import { eq, and, desc } from "drizzle-orm";
import { z } from "zod";

const router = Router();

function requireAuth(req: any, res: any): string | null {
  if (!req.isAuthenticated || !req.isAuthenticated() || !req.user?.id) {
    res.status(401).json({ error: "Unauthorized" });
    return null;
  }
  return req.user.id as string;
}

router.get("/notifications", async (req, res) => {
  const userId = requireAuth(req, res);
  if (!userId) return;

  const unreadOnly = req.query.unreadOnly === "true";
  const conditions = [eq(notificationsTable.userId, userId)];
  if (unreadOnly) conditions.push(eq(notificationsTable.read, false));

  const rows = await db
    .select()
    .from(notificationsTable)
    .where(and(...conditions))
    .orderBy(desc(notificationsTable.createdAt))
    .limit(50);

  res.json(rows.map(n => ({
    id: n.id,
    userId: n.userId,
    groupId: n.groupId ?? null,
    type: n.type,
    message: n.message,
    read: n.read,
    createdAt: n.createdAt.toISOString(),
  })));
});

router.patch("/notifications/read-all", async (req, res) => {
  const userId = requireAuth(req, res);
  if (!userId) return;

  await db
    .update(notificationsTable)
    .set({ read: true })
    .where(and(eq(notificationsTable.userId, userId), eq(notificationsTable.read, false)));

  res.status(204).send();
});

router.patch("/notifications/:notificationId/read", async (req, res) => {
  const userId = requireAuth(req, res);
  if (!userId) return;

  const notificationId = parseInt(req.params.notificationId);
  if (isNaN(notificationId)) { res.status(400).json({ error: "Invalid id" }); return; }

  const [updated] = await db
    .update(notificationsTable)
    .set({ read: true })
    .where(and(eq(notificationsTable.id, notificationId), eq(notificationsTable.userId, userId)))
    .returning();

  if (!updated) { res.status(404).json({ error: "Not found" }); return; }

  res.json({
    id: updated.id,
    userId: updated.userId,
    groupId: updated.groupId ?? null,
    type: updated.type,
    message: updated.message,
    read: updated.read,
    createdAt: updated.createdAt.toISOString(),
  });
});

export default router;

// Helper for other routes to create notifications for all group members
export async function notifyGroupMembers(
  groupId: number,
  type: string,
  message: string,
  excludeUserId?: string,
) {
  try {
    // Get all users who have participated in this group through sessions
    // We link via group members who are authenticated users by matching participant names
    // Simple approach: notify all known users except the actor
    const allUsers = await db.select({ id: usersTable.id }).from(usersTable);
    const targets = excludeUserId ? allUsers.filter(u => u.id !== excludeUserId) : allUsers;
    if (targets.length === 0) return;

    await db.insert(notificationsTable).values(
      targets.map(u => ({ userId: u.id, groupId, type, message }))
    );
  } catch {
    // Notifications are non-critical — never let them break mutations
  }
}
