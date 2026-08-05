import { Request, Response, NextFunction } from "express";
import { SettingsService } from "../services/settings.service";
import { sendSuccess } from "../utils/response.util";

export const SettingsController = {
  async get(_req: Request, res: Response, next: NextFunction) {
    try {
      const settings = await SettingsService.get();
      sendSuccess(res, "Settings retrieved", settings);
    } catch (err) {
      next(err);
    }
  },

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const settings = await SettingsService.update(req.body);
      sendSuccess(res, "Settings updated", settings);
    } catch (err) {
      next(err);
    }
  },
};
