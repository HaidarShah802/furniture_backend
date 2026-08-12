import { Request, Response, NextFunction } from "express";
import { PublicOrderService } from "../services/public-order.service";
import { sendCreated, sendSuccess } from "../utils/response.util";
import { AppError } from "../middlewares/error.middleware";

export const PublicOrderController = {
  async createOrder(req: Request, res: Response, next: NextFunction) {
    try {
      const sessionId = req.cookies?.luxe_cart;
      if (!sessionId) throw new AppError("Cart session not found", 400);

      const order = await PublicOrderService.createOrder(sessionId, req.body);
      sendCreated(res, "Order placed successfully", order);
    } catch (err) {
      next(err);
    }
  },

  async trackOrder(req: Request, res: Response, next: NextFunction) {
    try {
      const { orderNumber, identifier } = req.query as {
        orderNumber: string;
        identifier: string;
      };
      const order = await PublicOrderService.trackOrder(orderNumber, identifier);
      sendSuccess(res, "Order retrieved", order);
    } catch (err) {
      next(err);
    }
  },
};
