import { AppDataSource } from "../database/data-source";
import { CustomFurnitureRequest } from "../entities/CustomFurnitureRequest";

const repo = () => AppDataSource.getRepository(CustomFurnitureRequest);

export const CustomFurnitureRepository = {
  findAllPaginated(skip: number, take: number, search?: string, status?: string) {
    const qb = repo()
      .createQueryBuilder("request")
      .orderBy("request.createdAt", "DESC")
      .skip(skip)
      .take(take);

    if (search) {
      qb.andWhere(
        "(request.requestNumber ILIKE :search OR request.customerName ILIKE :search OR request.phone ILIKE :search OR request.email ILIKE :search)",
        { search: `%${search}%` }
      );
    }

    if (status) {
      qb.andWhere("request.status = :status", { status });
    }

    return qb.getManyAndCount();
  },

  findById(id: string) {
    return repo().findOne({ where: { id } });
  },

  create(data: Partial<CustomFurnitureRequest>) {
    const request = repo().create(data);
    return repo().save(request);
  },

  async update(id: string, data: Partial<CustomFurnitureRequest>) {
    await repo().update(id, data);
    return this.findById(id);
  },
};
