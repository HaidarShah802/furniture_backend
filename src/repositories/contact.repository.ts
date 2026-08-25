import { AppDataSource } from "../database/data-source";
import { ContactMessage } from "../entities/ContactMessage";

const repo = () => AppDataSource.getRepository(ContactMessage);

export const ContactRepository = {
  create(data: Partial<ContactMessage>) {
    const message = repo().create(data);
    return repo().save(message);
  },

  findAll(skip: number, take: number) {
    return repo().findAndCount({
      order: { createdAt: "DESC" },
      skip,
      take,
    });
  },

  async updateStatus(id: string, status: string) {
    await repo().update(id, { status: status as any });
    return repo().findOneOrFail({ where: { id } });
  },
};
