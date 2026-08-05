import { CategoryRepository } from "../repositories/category.repository";
import { AppError } from "../middlewares/error.middleware";
import { generateSlug } from "../utils/slug.util";
import { CreateCategoryPayload, UpdateCategoryPayload } from "../types/category";

export const CategoryService = {
  async findAll() {
    const categories = await CategoryRepository.findAll();
    return categories.map((c) => ({
      ...c,
      productCount: c.products?.length || 0,
      products: undefined,
    }));
  },

  async findById(id: string) {
    const category = await CategoryRepository.findById(id);
    if (!category) throw new AppError("Category not found", 404);
    return category;
  },

  async create(payload: CreateCategoryPayload) {
    const slug = payload.slug || generateSlug(payload.name);

    const existing = await CategoryRepository.findBySlug(slug);
    if (existing) throw new AppError("Category with this slug already exists", 409);

    return CategoryRepository.create({
      name: payload.name,
      slug,
      image: payload.image,
    });
  },

  async update(id: string, payload: UpdateCategoryPayload) {
    const category = await CategoryRepository.findById(id);
    if (!category) throw new AppError("Category not found", 404);

    const updateData: Record<string, unknown> = {};
    if (payload.name !== undefined) updateData.name = payload.name;
    if (payload.slug !== undefined) updateData.slug = payload.slug;
    else if (payload.name !== undefined) updateData.slug = generateSlug(payload.name);
    if (payload.image !== undefined) updateData.image = payload.image;

    return CategoryRepository.update(id, updateData);
  },

  async remove(id: string) {
    const category = await CategoryRepository.findById(id);
    if (!category) throw new AppError("Category not found", 404);
    if (category.products?.length) {
      throw new AppError("Cannot delete category with existing products", 400);
    }
    await CategoryRepository.remove(id);
  },
};
