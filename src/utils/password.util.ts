import bcrypt from "bcryptjs";
import { appConfig } from "../config/app.config";

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, appConfig.bcrypt.saltRounds);
}

export async function comparePassword(plain: string, hashed: string): Promise<boolean> {
  return bcrypt.compare(plain, hashed);
}
