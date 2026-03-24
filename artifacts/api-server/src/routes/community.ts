import { Router, type IRouter } from "express";
import { db, communityListingsTable } from "@workspace/db";
import { eq, sql } from "drizzle-orm";
import {
  CreateCommunityListingBody,
  GetCommunityListingsResponse,
  GetCommunityListingResponse,
} from "@workspace/api-zod";
import { getUserFromToken } from "./auth";

const router: IRouter = Router();

async function getAuthenticatedUser(req: any) {
  const token = req.cookies?.auth_token || req.headers.authorization?.replace("Bearer ", "");
  if (!token) return null;
  return getUserFromToken(token);
}

async function ensureDemoData() {
  const existing = await db
    .select()
    .from(communityListingsTable)
    .where(eq(communityListingsTable.isDemo, true));

  if (existing.length > 0) return;

  await db.insert(communityListingsTable).values([
    {
      userId: null,
      userName: "System Demo",
      type: "lost",
      itemName: "Black Wallet",
      description: "Lost a black leather wallet with ID cards and some cash inside.",
      location: "Near Central Park",
      date: "2026-03-20",
      contactEmail: "demo@findit.app",
      contactPhone: "0008333256",
      isDemo: true,
    },
    {
      userId: null,
      userName: "System Demo",
      type: "lost",
      itemName: "Car Keys",
      description: "Lost car keys with a blue keychain. Toyota key fob included.",
      location: "Shopping Mall Parking Area",
      date: "2026-03-21",
      contactEmail: "demo@findit.app",
      contactPhone: "0008333256",
      isDemo: true,
    },
    {
      userId: null,
      userName: "System Demo",
      type: "lost",
      itemName: "White Earbuds",
      description: "Lost white wireless earbuds in a white charging case.",
      location: "Office Building, 3rd Floor",
      date: "2026-03-22",
      contactEmail: "demo@findit.app",
      contactPhone: "0008333256",
      isDemo: true,
    },
    {
      userId: null,
      userName: "System Demo",
      type: "found",
      itemName: "Brown Wallet",
      description: "Found a brown wallet near the bus stop. Contains some cards.",
      location: "Near Bus Stop #42",
      date: "2026-03-19",
      contactEmail: "demo@findit.app",
      contactPhone: "0008333256",
      isDemo: true,
    },
    {
      userId: null,
      userName: "System Demo",
      type: "found",
      itemName: "Set of Keys",
      description: "Found a set of 4 keys with a red keyring in the garden.",
      location: "Riverside Garden",
      date: "2026-03-20",
      contactEmail: "demo@findit.app",
      contactPhone: "0008333256",
      isDemo: true,
    },
    {
      userId: null,
      userName: "System Demo",
      type: "found",
      itemName: "Smartwatch",
      description: "Found a black smartwatch in a café booth. Band has scratches.",
      location: "Green Leaf Café",
      date: "2026-03-23",
      contactEmail: "demo@findit.app",
      contactPhone: "0008333256",
      isDemo: true,
    },
  ]);
}

router.get("/listings", async (req, res) => {
  await ensureDemoData();

  let query = db.select().from(communityListingsTable);

  const conditions: any[] = [];
  if (req.query.type) {
    conditions.push(eq(communityListingsTable.type, req.query.type as string));
  }

  const listings = await db
    .select()
    .from(communityListingsTable)
    .orderBy(communityListingsTable.createdAt);

  const filtered = listings.filter((l) => {
    if (req.query.type && l.type !== req.query.type) return false;
    if (req.query.itemType && !l.itemName.toLowerCase().includes((req.query.itemType as string).toLowerCase())) return false;
    if (req.query.location && !l.location.toLowerCase().includes((req.query.location as string).toLowerCase())) return false;
    return true;
  });

  const data = GetCommunityListingsResponse.parse(
    filtered.map((l) => ({
      id: l.id,
      userId: l.userId ?? null,
      userName: l.userName,
      type: l.type,
      itemName: l.itemName,
      description: l.description,
      location: l.location,
      date: l.date,
      imageUrl: l.imageUrl ?? null,
      contactEmail: l.contactEmail ?? null,
      contactPhone: l.contactPhone ?? null,
      isDemo: l.isDemo,
      createdAt: l.createdAt,
    }))
  );
  res.json(data);
});

router.post("/listings", async (req, res) => {
  const user = await getAuthenticatedUser(req);

  const parsed = CreateCommunityListingBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "validation_error", message: "Invalid request body" });
    return;
  }

  const { type, itemName, description, location, date, contactEmail, contactPhone } = parsed.data;

  const [listing] = await db
    .insert(communityListingsTable)
    .values({
      userId: user?.id ?? null,
      userName: user?.name ?? "Anonymous",
      type,
      itemName,
      description,
      location,
      date,
      contactEmail: contactEmail ?? null,
      contactPhone: contactPhone ?? null,
      isDemo: false,
    })
    .returning();

  res.status(201).json({
    id: listing.id,
    userId: listing.userId ?? null,
    userName: listing.userName,
    type: listing.type,
    itemName: listing.itemName,
    description: listing.description,
    location: listing.location,
    date: listing.date,
    imageUrl: listing.imageUrl ?? null,
    contactEmail: listing.contactEmail ?? null,
    contactPhone: listing.contactPhone ?? null,
    isDemo: listing.isDemo,
    createdAt: listing.createdAt,
  });
});

router.get("/listings/:id", async (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (isNaN(id)) {
    res.status(400).json({ error: "bad_request", message: "Invalid id" });
    return;
  }

  const [listing] = await db
    .select()
    .from(communityListingsTable)
    .where(eq(communityListingsTable.id, id));

  if (!listing) {
    res.status(404).json({ error: "not_found", message: "Listing not found" });
    return;
  }

  const data = GetCommunityListingResponse.parse({
    id: listing.id,
    userId: listing.userId ?? null,
    userName: listing.userName,
    type: listing.type,
    itemName: listing.itemName,
    description: listing.description,
    location: listing.location,
    date: listing.date,
    imageUrl: listing.imageUrl ?? null,
    contactEmail: listing.contactEmail ?? null,
    contactPhone: listing.contactPhone ?? null,
    isDemo: listing.isDemo,
    createdAt: listing.createdAt,
  });
  res.json(data);
});

export default router;
