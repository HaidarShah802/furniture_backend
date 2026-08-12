import { Router } from "express";
import { PublicProductController } from "../controllers/public-product.controller";

const router = Router();

router.get("/", PublicProductController.findAll);
router.get("/:slug", PublicProductController.findBySlug);

export default router;
