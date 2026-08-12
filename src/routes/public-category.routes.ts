import { Router } from "express";
import { PublicCategoryController } from "../controllers/public-category.controller";

const router = Router();

router.get("/", PublicCategoryController.findAll);
router.get("/:slug", PublicCategoryController.findBySlug);

export default router;
