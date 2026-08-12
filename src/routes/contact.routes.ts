import { Router } from "express";
import { ContactController } from "../controllers/contact.controller";
import { validate } from "../middlewares/validation.middleware";
import { createContactSchema } from "../validators/contact.validator";

const router = Router();

router.post("/", validate(createContactSchema), ContactController.create);

export default router;
