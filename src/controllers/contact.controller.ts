import { Request, Response, NextFunction } from "express";
import { ContactService } from "../services/contact.service";
import { sendCreated, sendPaginated, sendSuccess } from "../utils/response.util";

export const ContactController = {
  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const message = await ContactService.create(req.body);
      sendCreated(res, "Message sent successfully", message);
    } catch (err) {
      next(err);
    }
  },

  async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const page = Math.max(1, Number(req.query.page) || 1);
      const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 20));
      const skip = (page - 1) * limit;
      const [data, total] = await ContactService.findAll(skip, limit);
      sendPaginated(res, "Contact messages fetched", data, {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      });
    } catch (err) {
      next(err);
    }
  },

  async updateStatus(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const { status } = req.body;
      if (!["new", "read", "resolved"].includes(status)) {
        return res.status(400).json({ success: false, message: "Invalid status" });
      }
      const msg = await ContactService.updateStatus(id, status);
      sendSuccess(res, "Status updated", msg);
    } catch (err) {
      next(err);
    }
  },
};
