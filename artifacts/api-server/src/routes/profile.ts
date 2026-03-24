import { Router, type IRouter } from "express";
import { db, usersTable, scanHistoryTable } from "@workspace/db";
import { eq, count, max } from "drizzle-orm";
import {
  UpdateProfileBody,
  GetProfileResponse,
  UpdateProfileResponse,
} from "@workspace/api-zod";
import { getUserFromToken } from "./auth";

const router: IRouter = Router();

async function getAuthenticatedUser(req: any) {
  const token = req.cookies?.auth_token || req.headers.authorization?.replace("Bearer ", "");
  if (!token) return null;
  return getUserFromToken(token);
}

router.get("/", async (req, res) => {
  const user = await getAuthenticatedUser(req);
  if (!user) {
    res.status(401).json({ error: "unauthorized", message: "Not authenticated" });
    return;
  }

  const [stats] = await db
    .select({
      totalScans: count(scanHistoryTable.id),
      lastScanDate: max(scanHistoryTable.scannedAt),
    })
    .from(scanHistoryTable)
    .where(eq(scanHistoryTable.userId, user.id));

  const itemsDetectedResult = await db
    .select({ count: count(scanHistoryTable.id) })
    .from(scanHistoryTable)
    .where(eq(scanHistoryTable.userId, user.id));

  const data = GetProfileResponse.parse({
    id: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone ?? null,
    totalScans: stats?.totalScans ?? 0,
    itemsDetected: itemsDetectedResult[0]?.count ?? 0,
    lastScanDate: stats?.lastScanDate ?? null,
  });
  res.json(data);
});

router.put("/", async (req, res) => {
  const user = await getAuthenticatedUser(req);
  if (!user) {
    res.status(401).json({ error: "unauthorized", message: "Not authenticated" });
    return;
  }

  const parsed = UpdateProfileBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "validation_error", message: "Invalid request body" });
    return;
  }

  const { name, phone } = parsed.data;

  const [updated] = await db
    .update(usersTable)
    .set({ name, phone: phone ?? null })
    .where(eq(usersTable.id, user.id))
    .returning();

  const [stats] = await db
    .select({
      totalScans: count(scanHistoryTable.id),
      lastScanDate: max(scanHistoryTable.scannedAt),
    })
    .from(scanHistoryTable)
    .where(eq(scanHistoryTable.userId, user.id));

  const data = UpdateProfileResponse.parse({
    id: updated.id,
    name: updated.name,
    email: updated.email,
    phone: updated.phone ?? null,
    totalScans: stats?.totalScans ?? 0,
    itemsDetected: stats?.totalScans ?? 0,
    lastScanDate: stats?.lastScanDate ?? null,
  });
  res.json(data);
});

export default router;
