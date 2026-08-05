import { SettingsRepository } from "../repositories/settings.repository";
import { UpdateSettingsPayload } from "../types/settings";

export const SettingsService = {
  async get() {
    return SettingsRepository.get();
  },

  async update(payload: UpdateSettingsPayload) {
    return SettingsRepository.upsert(payload);
  },
};
