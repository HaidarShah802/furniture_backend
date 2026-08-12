import { Request, Response, NextFunction } from "express";
import { PublicProductService } from "../services/public-product.service";
import { sendSuccess, sendPaginated } from "../utils/response.util";

export const PublicProductController = {
  async findAll(req: Request, res: Response, next: NextFunction) {
    try {
      const { products, pagination } = await PublicProductService.findAll({
        page: Number(req.query.page) || undefined,
        limit: Number(req.query.limit) || undefined,
        search: req.query.search as string,
        sortBy: req.query.sortBy as string,
        category: req.query.category as string,
        featured: req.query.featured as string,
      });
      sendPaginated(res, "Products retrieved", products, pagination);
    } catch (err) {
      next(err);
    }
  },

  async findBySlug(req: Request, res: Response, next: NextFunction) {
    try {
      const product = await PublicProductService.findBySlug(req.params.slug);
      sendSuccess(res, "Product retrieved", product);
    } catch (err) {
      next(err);
    }
  },
};
