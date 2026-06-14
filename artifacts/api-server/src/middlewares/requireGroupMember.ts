import { type Request, type Response, type NextFunction } from "express";
import { db, groupMembershipsTable } from "@workspace/db";
import { and, eq } from "drizzle-orm";

export async function requireGroupMember(
  req: Request,
  res: Response,
  next: NextFunction,
  groupIdParam: string,
) {
  const groupId = parseInt(groupIdParam, 10);
  if (isNaN(groupId)) {
    res.status(400).json({ error: "Invalid group id" });
    return;
  }

  const userId = (req.user as { id: string }).id;

  const [membership] = await db
    .select({ id: groupMembershipsTable.id })
    .from(groupMembershipsTable)
    .where(
      and(
        eq(groupMembershipsTable.groupId, groupId),
        eq(groupMembershipsTable.userId, userId),
      ),
    );

  if (!membership) {
    res.status(403).json({ error: "Forbidden" });
    return;
  }

  next();
}
