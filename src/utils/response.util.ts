import { Response } from "express";
import { ApiResponse, PaginatedApiResponse, PaginationMeta } from "../types/response";

export function sendSuccess<T>(res: Response, message: string, data?: T, statusCode = 200): void {
  const response: ApiResponse<T> = { success: true, message, data };
  res.status(statusCode).json(response);
}

export function sendCreated<T>(res: Response, message: string, data?: T): void {
  sendSuccess(res, message, data, 201);
}

export function sendPaginated<T>(
  res: Response,
  message: string,
  data: T,
  pagination: PaginationMeta
): void {
  const response: PaginatedApiResponse<T> = { success: true, message, data, pagination };
  res.status(200).json(response);
}

export function sendError(res: Response, message: string, statusCode = 400): void {
  const response: ApiResponse = { success: false, message };
  res.status(statusCode).json(response);
}
