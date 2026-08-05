import { ProductRepository } from "../repositories/product.repository";
import { AppError } from "../middlewares/error.middleware";
import { generateSlug } from "../utils/slug.util";
import { parsePagination, buildPaginationMeta } from "../utils/pagination.util";
import { CreateProductPayload, UpdateProductPayload } from "../types/product";
import { PaginationQuery } from "../types/pagination";

export const ProductService = {
  async findAll(query: PaginationQuery & { status?: string }) {
    const { page, limit, skip } = parsePagination(query);
    const [products, total] = await ProductRepository.findAllPaginated(skip, limit, query.search, query.status);
    return { products, pagination: buildPaginationMeta(page, limit, total) };
  },

  async findById(id: string) {
    const product = await ProductRepository.findById(id);
    if (!product) throw new AppError("Product not found", 404);
    return product;
  },

  async create(payload: CreateProductPayload) {
    const slug = payload.slug || generateSlug(payload.name);

    const existing = await ProductRepository.findBySlug(slug);
    if (existing) throw new AppError("Product with this slug already exists", 409);

    const product = await ProductRepository.create({
      name: payload.name,
      slug,
      description: payload.description,
      price: payload.price,
      salePrice: payload.salePrice,
      stock: payload.stock,
      status: payload.status,
      featured: payload.featured,
      categoryId: payload.categoryId,
    });

    if (payload.images?.length) {
      await ProductRepository.createImages(
        payload.images.map((img) => ({ ...img, productId: product.id }))
      );
    }

    if (payload.variants?.length) {
      await ProductRepository.createVariants(
        payload.variants.map((v) => ({ ...v, productId: product.id }))
      );
    }

    return ProductRepository.findById(product.id);
  },

  async update(id: string, payload: UpdateProductPayload) {
    const product = await ProductRepository.findById(id);
    if (!product) throw new AppError("Product not found", 404);

    const updateData: Record<string, unknown> = {};
    if (payload.name !== undefined) updateData.name = payload.name;
    if (payload.slug !== undefined) updateData.slug = payload.slug;
    else if (payload.name !== undefined) updateData.slug = generateSlug(payload.name);
    if (payload.description !== undefined) updateData.description = payload.description;
    if (payload.price !== undefined) updateData.price = payload.price;
    if (payload.salePrice !== undefined) updateData.salePrice = payload.salePrice;
    if (payload.stock !== undefined) updateData.stock = payload.stock;
    if (payload.status !== undefined) updateData.status = payload.status;
    if (payload.featured !== undefined) updateData.featured = payload.featured;
    if (payload.categoryId !== undefined) updateData.categoryId = payload.categoryId;

    if (payload.images) {
      await ProductRepository.deleteImagesByProductId(id);
      await ProductRepository.createImages(
        payload.images.map((img) => ({ ...img, productId: id }))
      );
    }

    if (payload.variants) {
      await ProductRepository.deleteVariantsByProductId(id);
      await ProductRepository.createVariants(
        payload.variants.map((v) => ({ ...v, productId: id }))
      );
    }

    return ProductRepository.update(id, updateData);
  },

  async remove(id: string) {
    const product = await ProductRepository.findById(id);
    if (!product) throw new AppError("Product not found", 404);
    await ProductRepository.softRemove(id);
  },
};
