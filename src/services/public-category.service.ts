import { CategoryRepository } from "../repositories/category.repository";
import { AppError } from "../middlewares/error.middleware";

export const PublicCategoryService = {
  async findAll() {
    const categories = await CategoryRepository.findAll();
    return categories.map((c) => ({
      ...c,
      productCount: c.products?.filter((p) => p.status === "active").length || 0,
      products: undefined,
    }));
  },

  async findBySlug(slug: string) {
    const category = await CategoryRepository.findBySlug(slug);
    if (!category) throw new AppError("Category not found", 404);
    return {
      ...category,
      productCount: category.products?.filter((p) => p.status === "active").length || 0,
      products: undefined,
    };
  },
};
