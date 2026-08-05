import { AppDataSource } from "../database/data-source";
import { Order } from "../entities/Order";

const repo = () => AppDataSource.getRepository(Order);

export const OrderRepository = {
  findAllPaginated(skip: number, take: number, search?: string, status?: string) {
    const qb = repo()
      .createQueryBuilder("order")
      .leftJoinAndSelect("order.items", "items")
      .orderBy("order.createdAt", "DESC")
      .skip(skip)
      .take(take);

    if (search) {
      qb.andWhere(
        "(order.orderNumber ILIKE :search OR order.customerName ILIKE :search OR order.email ILIKE :search)",
        { search: `%${search}%` }
      );
    }

    if (status) {
      qb.andWhere("order.orderStatus = :status", { status });
    }

    return qb.getManyAndCount();
  },

  findById(id: string) {
    return repo().findOne({ where: { id }, relations: ["items"] });
  },

  create(data: Partial<Order>) {
    const order = repo().create(data);
    return repo().save(order);
  },

  async update(id: string, data: Partial<Order>) {
    await repo().update(id, data);
    return this.findById(id);
  },
};
