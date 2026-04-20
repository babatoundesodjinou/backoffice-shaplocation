import { AuthUser } from './auth.models';

export interface User extends AuthUser {
  phone?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface UserFilters {
  q?: string;
  role?: string;
  status?: string;
  page?: number;
  limit?: number;
}
