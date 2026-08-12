import { Router } from "express";
import { CustomFurnitureController } from "../controllers/custom-furniture.controller";
import { authMiddleware } from "../middlewares/auth.middleware";
import { validate } from "../middlewares/validation.middleware";
import { updateCustomFurnitureStatusSchema } from "../validators/custom-furniture.validator";

const router = Router();

router.use(authMiddleware);

router.get("/", CustomFurnitureController.findAll);
router.get("/:id", CustomFurnitureController.findById);
router.patch("/:id/status", validate(updateCustomFurnitureStatusSchema), CustomFurnitureController.updateStatus);

export default router;
