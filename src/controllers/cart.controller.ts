import { Request, Response, NextFunction } from "express";
import crypto from "crypto";
import { CartService } from "../services/cart.service";
import { sendSuccess, sendCreated } from "../utils/response.util";

const COOKIE_NAME = "luxe_cart";
const COOKIE_MAX_AGE = 30 * 24 * 60 * 60 * 1000;

function getOrCreateSessionId(req: Request, res: Response): string {
  let sessionId = req.cookies?.[COOKIE_NAME];
  if (!sessionId) {
    sessionId = crypto.randomUUID();
    res.cookie(COOKIE_NAME, sessionId, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: COOKIE_MAX_AGE,
      path: "/",
    });
  }
  return sessionId;
}

export const CartController = {
  async getCart(req: Request, res: Response, next: NextFunction) {
    try {
      const sessionId = getOrCreateSessionId(req, res);
      const cart = await CartService.getCart(sessionId);
      sendSuccess(res, "Cart retrieved", cart);
    } catch (err) {
      next(err);
    }
  },

  async addItem(req: Request, res: Response, next: NextFunction) {
    try {
      const sessionId = getOrCreateSessionId(req, res);
      const { productId, variantId, quantity } = req.body;
      const cart = await CartService.addItem(sessionId, productId, variantId, quantity);
      sendCreated(res, "Item added to cart", cart);
    } catch (err) {
      next(err);
    }
  },

  async updateItem(req: Request, res: Response, next: NextFunction) {
    try {
      const sessionId = getOrCreateSessionId(req, res);
      const { quantity } = req.body;
      const cart = await CartService.updateItem(sessionId, req.params.id, quantity);
      sendSuccess(res, "Cart item updated", cart);
    } catch (err) {
      next(err);
    }
  },

  async removeItem(req: Request, res: Response, next: NextFunction) {
    try {
      const sessionId = getOrCreateSessionId(req, res);
      const cart = await CartService.removeItem(sessionId, req.params.id);
      sendSuccess(res, "Item removed from cart", cart);
    } catch (err) {
      next(err);
    }
  },

  async clearCart(req: Request, res: Response, next: NextFunction) {
    try {
      const sessionId = getOrCreateSessionId(req, res);
      const cart = await CartService.clearCart(sessionId);
      sendSuccess(res, "Cart cleared", cart);
    } catch (err) {
      next(err);
    }
  },
};
