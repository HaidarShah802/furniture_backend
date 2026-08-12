import { AppDataSource } from "../database/data-source";
import { Category } from "../entities/Category";

const repo = () => AppDataSource.getRepository(Category);

export const CategoryRepository = {
  findAll() {
    return repo().find({ order: { createdAt: "DESC" }, relations: ["products"] });
  },

  findById(id: string) {
    return repo().findOne({ where: { id }, relations: ["products"] });
  },

  findBySlug(slug: string) {
    return repo().findOne({ where: { slug }, relations: ["products"] });
  },

  create(data: Partial<Category>) {
    const category = repo().create(data);
    return repo().save(category);
  },

  async update(id: string, data: Partial<Category>) {
    await repo().update(id, data);
    return this.findById(id);
  },

  async remove(id: string) {
    const category = await this.findById(id);
    if (category) await repo().remove(category);
    return category;
  },
};
