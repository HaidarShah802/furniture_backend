import { AppDataSource } from "../database/data-source";
import { Product } from "../entities/Product";
import { ProductImage } from "../entities/ProductImage";
import { ProductVariant } from "../entities/ProductVariant";

const repo = () => AppDataSource.getRepository(Product);
const imageRepo = () => AppDataSource.getRepository(ProductImage);
const variantRepo = () => AppDataSource.getRepository(ProductVariant);

export const ProductRepository = {
  findAllPaginated(skip: number, take: number, search?: string, status?: string) {
    const qb = repo()
      .createQueryBuilder("product")
      .leftJoinAndSelect("product.category", "category")
      .leftJoinAndSelect("product.images", "images")
      .orderBy("product.createdAt", "DESC")
      .skip(skip)
      .take(take);

    if (search) {
      qb.andWhere("(product.name ILIKE :search OR product.slug ILIKE :search)", {
        search: `%${search}%`,
      });
    }

    if (status) {
      qb.andWhere("product.status = :status", { status });
    }

    return qb.getManyAndCount();
  },

  findById(id: string) {
    return repo().findOne({
      where: { id },
      relations: ["category", "images", "variants"],
    });
  },

  findBySlug(slug: string) {
    return repo().findOneBy({ slug });
  },

  create(data: Partial<Product>) {
    const product = repo().create(data);
    return repo().save(product);
  },

  async update(id: string, data: Partial<Product>) {
    await repo().update(id, data);
    return this.findById(id);
  },

  async softRemove(id: string) {
    return repo().softDelete(id);
  },

  createImages(images: Partial<ProductImage>[]) {
    const entities = imageRepo().create(images);
    return imageRepo().save(entities);
  },

  async deleteImagesByProductId(productId: string) {
    await imageRepo().delete({ productId });
  },

  createVariants(variants: Partial<ProductVariant>[]) {
    const entities = variantRepo().create(variants);
    return variantRepo().save(entities);
  },

  async deleteVariantsByProductId(productId: string) {
    await variantRepo().delete({ productId });
  },
};
