import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware";
import { ContactController } from "../controllers/contact.controller";

const router = Router();

router.use(authMiddleware);
router.get("/", ContactController.getAll);
router.patch("/:id/status", ContactController.updateStatus);

export default router;
