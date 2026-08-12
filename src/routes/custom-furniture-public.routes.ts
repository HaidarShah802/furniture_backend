import { Router } from "express";
import { CustomFurnitureController } from "../controllers/custom-furniture.controller";
import { validate } from "../middlewares/validation.middleware";
import { createCustomFurnitureRequestSchema } from "../validators/custom-furniture.validator";

const router = Router();

router.post("/", validate(createCustomFurnitureRequestSchema), CustomFurnitureController.create);

export default router;
