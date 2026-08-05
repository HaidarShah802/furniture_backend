import { Router } from "express";
import { ProductController } from "../controllers/product.controller";
import { authMiddleware } from "../middlewares/auth.middleware";
import { validate } from "../middlewares/validation.middleware";
import { createProductSchema, updateProductSchema } from "../validators/product.validator";

const router = Router();

router.use(authMiddleware);

router.get("/", ProductController.findAll);
router.get("/:id", ProductController.findById);
router.post("/", validate(createProductSchema), ProductController.create);
router.put("/:id", validate(updateProductSchema), ProductController.update);
router.delete("/:id", ProductController.remove);

export default router;
