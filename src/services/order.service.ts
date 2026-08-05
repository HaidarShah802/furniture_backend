import { OrderRepository } from "../repositories/order.repository";
import { AppError } from "../middlewares/error.middleware";
import { parsePagination, buildPaginationMeta } from "../utils/pagination.util";
import { UpdateOrderStatusPayload } from "../types/order";
import { PaginationQuery } from "../types/pagination";

export const OrderService = {
  async findAll(query: PaginationQuery & { status?: string }) {
    const { page, limit, skip } = parsePagination(query);
    const [orders, total] = await OrderRepository.findAllPaginated(skip, limit, query.search, query.status);
    return { orders, pagination: buildPaginationMeta(page, limit, total) };
  },

  async findById(id: string) {
    const order = await OrderRepository.findById(id);
    if (!order) throw new AppError("Order not found", 404);
    return order;
  },

  async updateStatus(id: string, payload: UpdateOrderStatusPayload) {
    const order = await OrderRepository.findById(id);
    if (!order) throw new AppError("Order not found", 404);

    const updateData: Record<string, unknown> = {
      orderStatus: payload.orderStatus,
    };
    if (payload.paymentStatus) updateData.paymentStatus = payload.paymentStatus;

    return OrderRepository.update(id, updateData);
  },
};
