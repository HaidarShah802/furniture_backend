import { Router } from "express";
import { OrderController } from "../controllers/order.controller";
import { authMiddleware } from "../middlewares/auth.middleware";
import { validate } from "../middlewares/validation.middleware";
import { updateOrderStatusSchema } from "../validators/order.validator";

const router = Router();

router.use(authMiddleware);

router.get("/", OrderController.findAll);
router.get("/:id", OrderController.findById);
router.patch("/:id/status", validate(updateOrderStatusSchema), OrderController.updateStatus);

export default router;
