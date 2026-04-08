import { Router } from "express";
import { eq } from "drizzle-orm";
import { db, taxRatesTable } from "@workspace/db";
import {
  CreateTaxRateBody,
  UpdateTaxRateBody,
  GetTaxRateParams,
  UpdateTaxRateParams,
  DeleteTaxRateParams,
} from "@workspace/api-zod";

const router = Router();

router.get("/tax-rates", async (_req, res): Promise<void> => {
  const rates = await db.select().from(taxRatesTable).orderBy(taxRatesTable.createdAt);
  res.json(rates.map(r => ({ ...r, rate: Number(r.rate) })));
});

router.post("/tax-rates", async (req, res): Promise<void> => {
  const parsed = CreateTaxRateBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [rate] = await db.insert(taxRatesTable).values({
    name: parsed.data.name,
    rate: String(parsed.data.rate),
    country: parsed.data.country ?? null,
    region: parsed.data.region ?? null,
    isDefault: parsed.data.isDefault ?? false,
  }).returning();
  res.status(201).json({ ...rate, rate: Number(rate.rate) });
});

router.get("/tax-rates/:id", async (req, res): Promise<void> => {
  const params = GetTaxRateParams.safeParse({ id: Number(Array.isArray(req.params.id) ? req.params.id[0] : req.params.id) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const [rate] = await db.select().from(taxRatesTable).where(eq(taxRatesTable.id, params.data.id));
  if (!rate) {
    res.status(404).json({ error: "Tax rate not found" });
    return;
  }
  res.json({ ...rate, rate: Number(rate.rate) });
});

router.patch("/tax-rates/:id", async (req, res): Promise<void> => {
  const params = UpdateTaxRateParams.safeParse({ id: Number(Array.isArray(req.params.id) ? req.params.id[0] : req.params.id) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const parsed = UpdateTaxRateBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const updateData: Record<string, unknown> = { ...parsed.data };
  if (parsed.data.rate !== undefined) updateData.rate = String(parsed.data.rate);

  const [rate] = await db.update(taxRatesTable).set(updateData).where(eq(taxRatesTable.id, params.data.id)).returning();
  if (!rate) {
    res.status(404).json({ error: "Tax rate not found" });
    return;
  }
  res.json({ ...rate, rate: Number(rate.rate) });
});

router.delete("/tax-rates/:id", async (req, res): Promise<void> => {
  const params = DeleteTaxRateParams.safeParse({ id: Number(Array.isArray(req.params.id) ? req.params.id[0] : req.params.id) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const [rate] = await db.delete(taxRatesTable).where(eq(taxRatesTable.id, params.data.id)).returning();
  if (!rate) {
    res.status(404).json({ error: "Tax rate not found" });
    return;
  }
  res.sendStatus(204);
});

export default router;
