import { Router } from "express";
import { SettingsController } from "../controllers/settings.controller";
import { authMiddleware } from "../middlewares/auth.middleware";
import { validate } from "../middlewares/validation.middleware";
import { updateSettingsSchema } from "../validators/settings.validator";

const router = Router();

router.use(authMiddleware);

router.get("/", SettingsController.get);
router.put("/", validate(updateSettingsSchema), SettingsController.update);

export default router;
