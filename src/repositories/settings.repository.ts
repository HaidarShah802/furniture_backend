import { AppDataSource } from "../database/data-source";
import { Settings } from "../entities/Settings";

const repo = () => AppDataSource.getRepository(Settings);

export const SettingsRepository = {
  async get() {
    const all = await repo().find();
    return all[0] || null;
  },

  async upsert(data: Partial<Settings>) {
    const existing = await this.get();
    if (existing) {
      await repo().update(existing.id, data);
      return repo().findOneBy({ id: existing.id });
    }
    const settings = repo().create(data);
    return repo().save(settings);
  },
};
