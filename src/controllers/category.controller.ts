import { Request, Response, NextFunction } from "express";
import { CategoryService } from "../services/category.service";
import { sendSuccess, sendCreated } from "../utils/response.util";

export const CategoryController = {
  async findAll(_req: Request, res: Response, next: NextFunction) {
    try {
      const categories = await CategoryService.findAll();
      sendSuccess(res, "Categories retrieved", categories);
    } catch (err) {
      next(err);
    }
  },

  async findById(req: Request, res: Response, next: NextFunction) {
    try {
      const category = await CategoryService.findById(req.params.id);
      sendSuccess(res, "Category retrieved", category);
    } catch (err) {
      next(err);
    }
  },

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const category = await CategoryService.create(req.body);
      sendCreated(res, "Category created", category);
    } catch (err) {
      next(err);
    }
  },

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const category = await CategoryService.update(req.params.id, req.body);
      sendSuccess(res, "Category updated", category);
    } catch (err) {
      next(err);
    }
  },

  async remove(req: Request, res: Response, next: NextFunction) {
    try {
      await CategoryService.remove(req.params.id);
      sendSuccess(res, "Category deleted");
    } catch (err) {
      next(err);
    }
  },
};
