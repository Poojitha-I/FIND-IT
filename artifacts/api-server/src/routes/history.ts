import { Router, type IRouter } from "express";
import { db, scanHistoryTable } from "@workspace/db";
import { eq, and } from "drizzle-orm";
import {
  CreateHistoryEntryBody,
  GetHistoryResponse,
  DeleteHistoryEntryResponse,
  ClearHistoryResponse,
} from "@workspace/api-zod";
import { getUserFromToken } from "./auth";

const router: IRouter = Router();

async function getAuthenticatedUserId(req: any): Promise<number | null> {
  const token = req.cookies?.auth_token || req.headers.authorization?.replace("Bearer ", "");
  if (!token) return null;
  const user = await getUserFromToken(token);
  return user?.id ?? null;
}

router.get("/", async (req, res) => {
  const userId = await getAuthenticatedUserId(req);
  if (!userId) {
    res.status(401).json({ error: "unauthorized", message: "Not authenticated" });
    return;
  }

  const history = await db
    .select()
    .from(scanHistoryTable)
    .where(eq(scanHistoryTable.userId, userId))
    .orderBy(scanHistoryTable.scannedAt);

  const data = GetHistoryResponse.parse(
    history.map((h) => ({
      id: h.id,
      userId: h.userId,
      itemName: h.itemName,
      status: h.status,
      confidenceScore: h.confidenceScore,
      imageData: h.imageData ?? null,
      notes: h.notes ?? null,
      scannedAt: h.scannedAt,
    }))
  );
  res.json(data);
});

router.post("/", async (req, res) => {
  const userId = await getAuthenticatedUserId(req);
  if (!userId) {
    res.status(401).json({ error: "unauthorized", message: "Not authenticated" });
    return;
  }

  const parsed = CreateHistoryEntryBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "validation_error", message: "Invalid request body" });
    return;
  }

  const { itemName, status, confidenceScore, imageData, notes } = parsed.data;
  const [entry] = await db
    .insert(scanHistoryTable)
    .values({
      userId,
      itemName,
      status,
      confidenceScore,
      imageData: imageData ?? null,
      notes: notes ?? null,
    })
    .returning();

  res.status(201).json({
    id: entry.id,
    userId: entry.userId,
    itemName: entry.itemName,
    status: entry.status,
    confidenceScore: entry.confidenceScore,
    imageData: entry.imageData ?? null,
    notes: entry.notes ?? null,
    scannedAt: entry.scannedAt,
  });
});

router.delete("/clear", async (req, res) => {
  const userId = await getAuthenticatedUserId(req);
  if (!userId) {
    res.status(401).json({ error: "unauthorized", message: "Not authenticated" });
    return;
  }

  await db.delete(scanHistoryTable).where(eq(scanHistoryTable.userId, userId));

  const data = ClearHistoryResponse.parse({ message: "History cleared" });
  res.json(data);
});

router.delete("/:id", async (req, res) => {
  const userId = await getAuthenticatedUserId(req);
  if (!userId) {
    res.status(401).json({ error: "unauthorized", message: "Not authenticated" });
    return;
  }

  const id = parseInt(req.params.id, 10);
  if (isNaN(id)) {
    res.status(400).json({ error: "bad_request", message: "Invalid id" });
    return;
  }

  await db
    .delete(scanHistoryTable)
    .where(and(eq(scanHistoryTable.id, id), eq(scanHistoryTable.userId, userId)));

  const data = DeleteHistoryEntryResponse.parse({ message: "Deleted" });
  res.json(data);
});

export default router;
