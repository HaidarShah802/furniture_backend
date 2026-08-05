import { AdminRepository } from "../repositories/admin.repository";
import { comparePassword } from "../utils/password.util";
import { generateToken } from "../utils/jwt.util";
import { AppError } from "../middlewares/error.middleware";
import { LoginPayload, AdminProfile } from "../types/auth";

export const AuthService = {
  async login(payload: LoginPayload) {
    const admin = await AdminRepository.findByEmail(payload.email);
    if (!admin) throw new AppError("Invalid email or password", 401);

    const valid = await comparePassword(payload.password, admin.password);
    if (!valid) throw new AppError("Invalid email or password", 401);

    const token = generateToken({ id: admin.id, email: admin.email, role: admin.role });

    return {
      token,
      admin: {
        id: admin.id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
      },
    };
  },

  async getProfile(id: string): Promise<AdminProfile> {
    const admin = await AdminRepository.findById(id);
    if (!admin) throw new AppError("Admin not found", 404);

    return {
      id: admin.id,
      name: admin.name,
      email: admin.email,
      role: admin.role,
      createdAt: admin.createdAt,
    };
  },
};
