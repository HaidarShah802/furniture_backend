import { Request, Response, NextFunction } from "express";
import { ProductService } from "../services/product.service";
import { sendSuccess, sendCreated, sendPaginated } from "../utils/response.util";

export const ProductController = {
  async findAll(req: Request, res: Response, next: NextFunction) {
    try {
      const { products, pagination } = await ProductService.findAll({
        page: Number(req.query.page) || undefined,
        limit: Number(req.query.limit) || undefined,
        search: req.query.search as string,
        status: req.query.status as string,
      });
      sendPaginated(res, "Products retrieved", products, pagination);
    } catch (err) {
      next(err);
    }
  },

  async findById(req: Request, res: Response, next: NextFunction) {
    try {
      const product = await ProductService.findById(req.params.id);
      sendSuccess(res, "Product retrieved", product);
    } catch (err) {
      next(err);
    }
  },

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const product = await ProductService.create(req.body);
      sendCreated(res, "Product created", product);
    } catch (err) {
      next(err);
    }
  },

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const product = await ProductService.update(req.params.id, req.body);
      sendSuccess(res, "Product updated", product);
    } catch (err) {
      next(err);
    }
  },

  async remove(req: Request, res: Response, next: NextFunction) {
    try {
      await ProductService.remove(req.params.id);
      sendSuccess(res, "Product deleted");
    } catch (err) {
      next(err);
    }
  },
};
