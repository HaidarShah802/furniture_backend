import { Router } from "express";
import { CartController } from "../controllers/cart.controller";
import { validate } from "../middlewares/validation.middleware";
import { addToCartSchema, updateCartItemSchema } from "../validators/cart.validator";

const router = Router();

router.get("/", CartController.getCart);
router.post("/items", validate(addToCartSchema), CartController.addItem);
router.patch("/items/:id", validate(updateCartItemSchema), CartController.updateItem);
router.delete("/items/:id", CartController.removeItem);
router.delete("/", CartController.clearCart);

export default router;
