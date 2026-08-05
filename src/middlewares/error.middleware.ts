import { Request, Response, NextFunction } from "express";
import { env } from "../config/env.config";

export class AppError extends Error {
  statusCode: number;

  constructor(message: string, statusCode = 400) {
    super(message);
    this.statusCode = statusCode;
    Object.setPrototypeOf(this, AppError.prototype);
  }
}

export function errorMiddleware(err: Error, _req: Request, res: Response, _next: NextFunction): void {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      success: false,
      message: err.message,
    });
    return;
  }

  console.error("[ERROR]", err);

  res.status(500).json({
    success: false,
    message: env.isProduction ? "Internal server error" : err.message,
  });
}
