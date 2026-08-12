import { Router } from "express";
import { PublicSettingsController } from "../controllers/public-settings.controller";

const router = Router();

router.get("/", PublicSettingsController.getSettings);

export default router;
