import { Request, Response, NextFunction } from "express";
import { ContactService } from "../services/contact.service";
import { sendCreated } from "../utils/response.util";

export const ContactController = {
  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const message = await ContactService.create(req.body);
      sendCreated(res, "Message sent successfully", message);
    } catch (err) {
      next(err);
    }
  },
};
