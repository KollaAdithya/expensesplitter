import { Router } from "express";
import { db, expenseCommentsTable } from "@workspace/db";
import { eq, and } from "drizzle-orm";
import { z } from "zod";
import { requireGroupMember } from "../middlewares/requireGroupMember";
import { requireExpenseInGroup } from "../middlewares/requireExpenseInGroup";

const router = Router();

router.param("groupId", requireGroupMember);
router.param("expenseId", requireExpenseInGroup);

const commentInputSchema = z.object({
  authorName: z.string().min(1),
  text: z.string().min(1),
});

router.get("/groups/:groupId/expenses/:expenseId/comments", async (req, res) => {
  const expenseId = parseInt(req.params.expenseId);
  if (isNaN(expenseId)) { res.status(400).json({ error: "Invalid expense id" }); return; }

  const comments = await db
    .select()
    .from(expenseCommentsTable)
    .where(eq(expenseCommentsTable.expenseId, expenseId))
    .orderBy(expenseCommentsTable.createdAt);

  res.json(comments.map(c => ({
    id: c.id,
    expenseId: c.expenseId,
    authorName: c.authorName,
    text: c.text,
    createdAt: c.createdAt.toISOString(),
  })));
});

router.post("/groups/:groupId/expenses/:expenseId/comments", async (req, res) => {
  const expenseId = parseInt(req.params.expenseId);
  if (isNaN(expenseId)) { res.status(400).json({ error: "Invalid expense id" }); return; }

  const parsed = commentInputSchema.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: "Invalid input" }); return; }

  const [comment] = await db.insert(expenseCommentsTable).values({
    expenseId,
    authorName: parsed.data.authorName,
    text: parsed.data.text,
  }).returning();

  res.status(201).json({
    id: comment.id,
    expenseId: comment.expenseId,
    authorName: comment.authorName,
    text: comment.text,
    createdAt: comment.createdAt.toISOString(),
  });
});

router.delete("/groups/:groupId/expenses/:expenseId/comments/:commentId", async (req, res) => {
  const expenseId = parseInt(req.params.expenseId);
  const commentId = parseInt(req.params.commentId);
  if (isNaN(expenseId) || isNaN(commentId)) { res.status(400).json({ error: "Invalid ids" }); return; }

  await db.delete(expenseCommentsTable).where(
    and(eq(expenseCommentsTable.id, commentId), eq(expenseCommentsTable.expenseId, expenseId))
  );
  res.status(204).send();
});

export default router;
