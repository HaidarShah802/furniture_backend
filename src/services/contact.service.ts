import { ContactRepository } from "../repositories/contact.repository";

export const ContactService = {
  async create(data: { name: string; email: string; phone?: string; subject: string; message: string }) {
    return ContactRepository.create({
      name: data.name,
      email: data.email,
      phone: data.phone || null,
      subject: data.subject,
      message: data.message,
    });
  },

  async findAll(skip: number, take: number) {
    return ContactRepository.findAll(skip, take);
  },

  async updateStatus(id: string, status: string) {
    return ContactRepository.updateStatus(id, status);
  },
};
