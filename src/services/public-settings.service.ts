import { AppDataSource } from "../database/data-source";
import { Settings } from "../entities/Settings";

export const PublicSettingsService = {
  async getPublicSettings() {
    const settings = await AppDataSource.getRepository(Settings).find();
    const record = settings[0] || null;

    if (!record) return null;

    return {
      storeName: record.storeName,
      phone: record.phone,
      whatsapp: record.whatsapp,
      email: record.email,
      address: record.address,
      facebook: record.facebook,
      instagram: record.instagram,
      logo: record.logo,
    };
  },
};
