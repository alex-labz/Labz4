import { pgTable, serial, text, json } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const campaignsTable = pgTable("campaigns", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  tag: text("tag").notNull(),
  description: text("description").notNull(),
  applyLink: text("apply_link").notNull(),
  imageUrl: text("image_url").notNull(),
  type: text("type").notNull(),
  status: text("status").notNull().default("active"),
  tagIds: json("tag_ids").$type<number[]>().notNull().default([]),
});

export const insertCampaignSchema = createInsertSchema(campaignsTable).omit({ id: true });
export type InsertCampaign = z.infer<typeof insertCampaignSchema>;
export type Campaign = typeof campaignsTable.$inferSelect;
