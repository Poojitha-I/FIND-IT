import { pgTable, text, serial, integer, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { usersTable } from "./users";

export const communityListingsTable = pgTable("community_listings", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => usersTable.id),
  userName: text("user_name").notNull(),
  type: text("type").notNull(),
  itemName: text("item_name").notNull(),
  description: text("description").notNull(),
  location: text("location").notNull(),
  date: text("date").notNull(),
  imageUrl: text("image_url"),
  contactEmail: text("contact_email"),
  contactPhone: text("contact_phone"),
  isDemo: boolean("is_demo").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertCommunityListingSchema = createInsertSchema(communityListingsTable).omit({ id: true, createdAt: true });
export type InsertCommunityListing = z.infer<typeof insertCommunityListingSchema>;
export type CommunityListing = typeof communityListingsTable.$inferSelect;
