import { Router } from "express";
import { eq } from "drizzle-orm";
import { db, appUsersTable } from "@workspace/db";
import { z } from "zod";

const router = Router();

const UserRoleEnum = z.enum(["developer", "admin", "sales", "shipper", "accountant", "viewer"]);

const CreateUserBody = z.object({
  email:     z.string().email(),
  name:      z.string().optional(),
  role:      UserRoleEnum,
  invitedBy: z.string().optional(),
});

const UpdateUserBody = z.object({
  name: z.string().optional(),
  role: UserRoleEnum.optional(),
});

const ROLE_ORDER = ["developer", "admin", "sales", "accountant", "shipper", "viewer"];

router.get("/users", async (_req, res): Promise<void> => {
  const users = await db.select().from(appUsersTable).orderBy(appUsersTable.createdAt);
  users.sort((a, b) => {
    const ai = ROLE_ORDER.indexOf(a.role);
    const bi = ROLE_ORDER.indexOf(b.role);
    return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
  });
  res.json(users);
});

router.post("/users", async (req, res): Promise<void> => {
  const parsed = CreateUserBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  try {
    const [user] = await db.insert(appUsersTable).values(parsed.data).returning();
    res.status(201).json(user);
  } catch (err: any) {
    if (err.code === "23505") {
      res.status(409).json({ error: "A user with that email already exists." });
    } else {
      res.status(500).json({ error: "Failed to create user." });
    }
  }
});

router.patch("/users/:id", async (req, res): Promise<void> => {
  const id = parseInt(req.params.id as string);
  if (isNaN(id)) { res.status(400).json({ error: "Invalid id" }); return; }
  const parsed = UpdateUserBody.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: parsed.error.message }); return; }
  const [user] = await db.update(appUsersTable).set(parsed.data).where(eq(appUsersTable.id, id)).returning();
  if (!user) { res.status(404).json({ error: "User not found" }); return; }
  res.json(user);
});

router.delete("/users/:id", async (req, res): Promise<void> => {
  const id = parseInt(req.params.id as string);
  if (isNaN(id)) { res.status(400).json({ error: "Invalid id" }); return; }
  await db.delete(appUsersTable).where(eq(appUsersTable.id, id));
  res.json({ success: true });
});

export default router;
