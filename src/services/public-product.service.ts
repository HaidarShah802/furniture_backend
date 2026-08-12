import { ProductRepository } from "../repositories/product.repository";
import { AppError } from "../middlewares/error.middleware";
import { parsePagination, buildPaginationMeta } from "../utils/pagination.util";
import { PaginationQuery } from "../types/pagination";

interface PublicProductQuery extends PaginationQuery {
  category?: string;
  featured?: string;
}

export const PublicProductService = {
  async findAll(query: PublicProductQuery) {
    const { page, limit, skip } = parsePagination(query);
    const [products, total] = await ProductRepository.findAllPublic(
      skip,
      limit,
      query.search,
      query.category,
      query.sortBy,
      query.sortOrder as "ASC" | "DESC" | undefined,
      query.featured === "true" ? true : undefined,
    );
    return { products, pagination: buildPaginationMeta(page, limit, total) };
  },

  async findBySlug(slug: string) {
    const product = await ProductRepository.findBySlug(slug);
    if (!product || product.status !== "active") {
      throw new AppError("Product not found", 404);
    }
    return product;
  },
};
