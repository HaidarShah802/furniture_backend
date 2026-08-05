import { Request, Response, NextFunction } from "express";
import { OrderService } from "../services/order.service";
import { sendSuccess, sendPaginated } from "../utils/response.util";

export const OrderController = {
  async findAll(req: Request, res: Response, next: NextFunction) {
    try {
      const { orders, pagination } = await OrderService.findAll({
        page: Number(req.query.page) || undefined,
        limit: Number(req.query.limit) || undefined,
        search: req.query.search as string,
        status: req.query.status as string,
      });
      sendPaginated(res, "Orders retrieved", orders, pagination);
    } catch (err) {
      next(err);
    }
  },

  async findById(req: Request, res: Response, next: NextFunction) {
    try {
      const order = await OrderService.findById(req.params.id);
      sendSuccess(res, "Order retrieved", order);
    } catch (err) {
      next(err);
    }
  },

  async updateStatus(req: Request, res: Response, next: NextFunction) {
    try {
      const order = await OrderService.updateStatus(req.params.id, req.body);
      sendSuccess(res, "Order status updated", order);
    } catch (err) {
      next(err);
    }
  },
};
