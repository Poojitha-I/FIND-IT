import { pgTable, text, serial, integer, timestamp, real } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { usersTable } from "./users";

export const scanHistoryTable = pgTable("scan_history", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => usersTable.id),
  itemName: text("item_name").notNull(),
  status: text("status").notNull(),
  confidenceScore: real("confidence_score").notNull(),
  imageData: text("image_data"),
  notes: text("notes"),
  scannedAt: timestamp("scanned_at").defaultNow().notNull(),
});

export const insertScanHistorySchema = createInsertSchema(scanHistoryTable).omit({ id: true, scannedAt: true });
export type InsertScanHistory = z.infer<typeof insertScanHistorySchema>;
export type ScanHistory = typeof scanHistoryTable.$inferSelect;
