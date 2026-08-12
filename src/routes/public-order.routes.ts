import { Router } from "express";
import { PublicOrderController } from "../controllers/public-order.controller";
import { validate, validateQuery } from "../middlewares/validation.middleware";
import { createOrderSchema, trackOrderSchema } from "../validators/public-order.validator";

const router = Router();

router.post("/", validate(createOrderSchema), PublicOrderController.createOrder);
router.get("/track", validateQuery(trackOrderSchema), PublicOrderController.trackOrder);

export default router;
