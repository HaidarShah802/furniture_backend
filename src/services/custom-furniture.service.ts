import { CustomFurnitureRepository } from "../repositories/custom-furniture.repository";
import { AppError } from "../middlewares/error.middleware";
import { parsePagination, buildPaginationMeta } from "../utils/pagination.util";
import { generateRequestNumber } from "../utils/request-number.util";
import { PaginationQuery } from "../types/pagination";
import { CustomFurnitureStatus } from "../entities/CustomFurnitureRequest";

export const CustomFurnitureService = {
  async findAll(query: PaginationQuery & { status?: string }) {
    const { page, limit, skip } = parsePagination(query);
    const [requests, total] = await CustomFurnitureRepository.findAllPaginated(skip, limit, query.search, query.status);
    return { requests, pagination: buildPaginationMeta(page, limit, total) };
  },

  async findById(id: string) {
    const request = await CustomFurnitureRepository.findById(id);
    if (!request) throw new AppError("Custom furniture request not found", 404);
    return request;
  },

  async create(data: Record<string, unknown>) {
    const requestNumber = await generateRequestNumber();

    const createData: Record<string, unknown> = {
      ...data,
      requestNumber,
      status: "new",
    };

    if (data.referenceImages) {
      createData.referenceImages = JSON.stringify(data.referenceImages);
    }

    return CustomFurnitureRepository.create(createData);
  },

  async updateStatus(id: string, status: CustomFurnitureStatus) {
    const request = await CustomFurnitureRepository.findById(id);
    if (!request) throw new AppError("Custom furniture request not found", 404);
    return CustomFurnitureRepository.update(id, { status });
  },
};
