export interface LoginPayload {
  email: string;
  password: string;
}

export interface JwtPayload {
  id: string;
  email: string;
  role: string;
}

export interface AdminProfile {
  id: string;
  name: string;
  email: string;
  role: string;
  createdAt: Date;
}
