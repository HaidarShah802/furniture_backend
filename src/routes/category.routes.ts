import { Router } from "express";
import { CategoryController } from "../controllers/category.controller";
import { authMiddleware } from "../middlewares/auth.middleware";
import { validate } from "../middlewares/validation.middleware";
import { createCategorySchema, updateCategorySchema } from "../validators/category.validator";

const router = Router();

router.use(authMiddleware);

router.get("/", CategoryController.findAll);
router.get("/:id", CategoryController.findById);
router.post("/", validate(createCategorySchema), CategoryController.create);
router.put("/:id", validate(updateCategorySchema), CategoryController.update);
router.delete("/:id", CategoryController.remove);

export default router;
