import { Router, type IRouter } from "express";
import { db, campaignsTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router: IRouter = Router();

router.get("/campaigns", async (req, res) => {
  const type = req.query.type as string | undefined;
  const rows = type
    ? await db.select().from(campaignsTable).where(eq(campaignsTable.type, type)).orderBy(campaignsTable.id)
    : await db.select().from(campaignsTable).orderBy(campaignsTable.id);
  res.json(rows.map(c => ({
    id: c.id, title: c.title, tag: c.tag, description: c.description,
    applyLink: c.applyLink, imageUrl: c.imageUrl, type: c.type,
    status: c.status, tagIds: c.tagIds ?? [],
  })));
});

router.post("/campaigns", async (req, res) => {
  const { title, tag, description, applyLink, imageUrl, type, status, tagIds } = req.body;
  const [campaign] = await db.insert(campaignsTable)
    .values({ title, tag, description, applyLink, imageUrl, type, status: status ?? "active", tagIds: tagIds ?? [] })
    .returning();
  res.status(201).json({
    id: campaign.id, title: campaign.title, tag: campaign.tag,
    description: campaign.description, applyLink: campaign.applyLink,
    imageUrl: campaign.imageUrl, type: campaign.type,
    status: campaign.status, tagIds: campaign.tagIds ?? [],
  });
});

router.put("/campaigns/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  const { title, tag, description, applyLink, imageUrl, type, status, tagIds } = req.body;
  const [campaign] = await db.update(campaignsTable)
    .set({ title, tag, description, applyLink, imageUrl, type, status: status ?? "active", tagIds: tagIds ?? [] })
    .where(eq(campaignsTable.id, id))
    .returning();
  res.json({
    id: campaign.id, title: campaign.title, tag: campaign.tag,
    description: campaign.description, applyLink: campaign.applyLink,
    imageUrl: campaign.imageUrl, type: campaign.type,
    status: campaign.status, tagIds: campaign.tagIds ?? [],
  });
});

router.delete("/campaigns/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  await db.delete(campaignsTable).where(eq(campaignsTable.id, id));
  res.json({ success: true });
});

export default router;
