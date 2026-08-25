import { Router } from "express";
import authRoutes from "./auth.routes";
import productRoutes from "./product.routes";
import categoryRoutes from "./category.routes";
import orderRoutes from "./order.routes";
import settingsRoutes from "./settings.routes";
import publicProductRoutes from "./public-product.routes";
import publicCategoryRoutes from "./public-category.routes";
import cartRoutes from "./cart.routes";
import publicOrderRoutes from "./public-order.routes";
import contactRoutes from "./contact.routes";
import publicSettingsRoutes from "./public-settings.routes";
import customFurniturePublicRoutes from "./custom-furniture-public.routes";
import customFurnitureRoutes from "./custom-furniture.routes";
import contactAdminRoutes from "./contact-admin.routes";

const router = Router();

router.use("/products", publicProductRoutes);
router.use("/categories", publicCategoryRoutes);
router.use("/cart", cartRoutes);
router.use("/orders", publicOrderRoutes);
router.use("/contact", contactRoutes);
router.use("/settings", publicSettingsRoutes);
router.use("/custom-furniture/requests", customFurniturePublicRoutes);

router.use("/admin", authRoutes);
router.use("/admin/products", productRoutes);
router.use("/admin/categories", categoryRoutes);
router.use("/admin/orders", orderRoutes);
router.use("/admin/settings", settingsRoutes);
router.use("/admin/custom-furniture", customFurnitureRoutes);
router.use("/admin/contact-messages", contactAdminRoutes);

export default router;
