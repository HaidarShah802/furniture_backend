import { Response, NextFunction } from "express";
import { verifyToken } from "../utils/jwt.util";
import { sendError } from "../utils/response.util";
import { AuthenticatedRequest } from "../types/request";

export function authMiddleware(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
  const header = req.headers.authorization;

  if (!header || !header.startsWith("Bearer ")) {
    sendError(res, "Authentication required", 401);
    return;
  }

  try {
    const token = header.split(" ")[1];
    req.admin = verifyToken(token);
    next();
  } catch {
    sendError(res, "Invalid or expired token", 401);
  }
}

export function roleMiddleware(...roles: string[]) {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
    if (!req.admin || !roles.includes(req.admin.role)) {
      sendError(res, "Insufficient permissions", 403);
      return;
    }
    next();
  };
}
