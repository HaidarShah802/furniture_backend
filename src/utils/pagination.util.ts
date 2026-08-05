import { appConfig } from "../config/app.config";
import { PaginationQuery } from "../types/pagination";
import { PaginationMeta } from "../types/response";

export function parsePagination(query: PaginationQuery) {
  const page = Math.max(1, query.page || appConfig.pagination.defaultPage);
  const limit = Math.min(
    Math.max(1, query.limit || appConfig.pagination.defaultLimit),
    appConfig.pagination.maxLimit
  );
  const skip = (page - 1) * limit;

  return { page, limit, skip };
}

export function buildPaginationMeta(page: number, limit: number, total: number): PaginationMeta {
  return {
    page,
    limit,
    total,
    totalPages: Math.ceil(total / limit),
  };
}
