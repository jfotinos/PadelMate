import { UserRole } from "./role.enum";

export interface AdminUser {
  id: number;
  email: string;
  rol: UserRole | 'jugador' | 'club' | 'admin';
  nombre?: string | null;
  fechaRegistro?: string | null;
  lastLogin?: string | null;

  isActive: boolean;
  isBanned: boolean;
  bannedReason?: string | null;
  bannedUntil?: string | null;
}

export interface AdminUsersQuery {
  q?: string;
  role?: 'jugador' | 'club' | 'admin' | '';
  state?: 'all' | 'active' | 'inactive' | 'banned';
  page?: number;
  limit?: number;
  pageSize?: number;
}

export interface AdminUsersPage {
  items: AdminUser[];
  total: number;
  page: number;
  limit: number;
  pages: number;
}