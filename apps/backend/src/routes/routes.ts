import { Router } from "express";
import { createContact, getContacts } from "../controllers/controller";
import { validate } from "../middleware/validate";
import { createContactSchema } from "../validations/schema";

const router = Router();

router.post("/", validate(createContactSchema), createContact);
router.get("/", getContacts);

export default router;
