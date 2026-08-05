import { AppDataSource } from "../database/data-source";
import { Admin } from "../entities/Admin";

const repo = () => AppDataSource.getRepository(Admin);

export const AdminRepository = {
  findByEmail(email: string) {
    return repo().findOneBy({ email });
  },

  findById(id: string) {
    return repo().findOneBy({ id });
  },

  create(data: Partial<Admin>) {
    const admin = repo().create(data);
    return repo().save(admin);
  },
};
