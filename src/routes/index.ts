import { Router } from "express";
import authRoutes from "./auth.routes";
import productRoutes from "./product.routes";
import categoryRoutes from "./category.routes";
import orderRoutes from "./order.routes";
import settingsRoutes from "./settings.routes";

const router = Router();

router.use("/admin", authRoutes);
router.use("/admin/products", productRoutes);
router.use("/admin/categories", categoryRoutes);
router.use("/admin/orders", orderRoutes);
router.use("/admin/settings", settingsRoutes);

export default router;
