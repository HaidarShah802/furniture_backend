import { Request, Response, NextFunction } from "express";
import { AuthService } from "../services/auth.service";
import { sendSuccess } from "../utils/response.util";
import { AuthenticatedRequest } from "../types/request";

export const AuthController = {
  async login(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await AuthService.login(req.body);
      sendSuccess(res, "Login successful", result);
    } catch (err) {
      next(err);
    }
  },

  async getProfile(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const profile = await AuthService.getProfile(req.admin!.id);
      sendSuccess(res, "Profile retrieved", profile);
    } catch (err) {
      next(err);
    }
  },
};
