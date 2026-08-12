import { Request, Response, NextFunction } from "express";
import { PublicSettingsService } from "../services/public-settings.service";
import { sendSuccess } from "../utils/response.util";

export const PublicSettingsController = {
  async getSettings(_req: Request, res: Response, next: NextFunction) {
    try {
      const settings = await PublicSettingsService.getPublicSettings();
      sendSuccess(res, "Settings retrieved", settings);
    } catch (err) {
      next(err);
    }
  },
};
