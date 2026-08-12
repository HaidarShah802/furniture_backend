import { Request, Response, NextFunction } from "express";
import { CustomFurnitureService } from "../services/custom-furniture.service";
import { sendSuccess, sendCreated, sendPaginated } from "../utils/response.util";

export const CustomFurnitureController = {
  async findAll(req: Request, res: Response, next: NextFunction) {
    try {
      const { requests, pagination } = await CustomFurnitureService.findAll({
        page: Number(req.query.page) || undefined,
        limit: Number(req.query.limit) || undefined,
        search: req.query.search as string,
        status: req.query.status as string,
      });
      sendPaginated(res, "Custom furniture requests retrieved", requests, pagination);
    } catch (err) {
      next(err);
    }
  },

  async findById(req: Request, res: Response, next: NextFunction) {
    try {
      const request = await CustomFurnitureService.findById(req.params.id);
      sendSuccess(res, "Custom furniture request retrieved", request);
    } catch (err) {
      next(err);
    }
  },

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const request = await CustomFurnitureService.create(req.body);
      sendCreated(res, "Custom furniture request submitted", request);
    } catch (err) {
      next(err);
    }
  },

  async updateStatus(req: Request, res: Response, next: NextFunction) {
    try {
      const request = await CustomFurnitureService.updateStatus(req.params.id, req.body.status);
      sendSuccess(res, "Custom furniture request status updated", request);
    } catch (err) {
      next(err);
    }
  },
};
