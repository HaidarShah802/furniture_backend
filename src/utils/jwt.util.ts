import jwt, { SignOptions } from "jsonwebtoken";
import { env } from "../config/env.config";
import { JwtPayload } from "../types/auth";

export function generateToken(payload: JwtPayload): string {
  const options: SignOptions = { expiresIn: env.jwt.expiresIn as SignOptions["expiresIn"] };
  return jwt.sign({ ...payload }, env.jwt.secret, options);
}

export function verifyToken(token: string): JwtPayload {
  return jwt.verify(token, env.jwt.secret) as JwtPayload;
}
