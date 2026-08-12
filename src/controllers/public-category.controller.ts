import { Request, Response, NextFunction } from "express";
import { PublicCategoryService } from "../services/public-category.service";
import { sendSuccess } from "../utils/response.util";

export const PublicCategoryController = {
  async findAll(_req: Request, res: Response, next: NextFunction) {
    try {
      const categories = await PublicCategoryService.findAll();
      sendSuccess(res, "Categories retrieved", categories);
    } catch (err) {
      next(err);
    }
  },

  async findBySlug(req: Request, res: Response, next: NextFunction) {
    try {
      const category = await PublicCategoryService.findBySlug(req.params.slug);
      sendSuccess(res, "Category retrieved", category);
    } catch (err) {
      next(err);
    }
  },
};
