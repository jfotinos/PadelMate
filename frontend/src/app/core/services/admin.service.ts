import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { AdminUser, AdminUsersPage, AdminUsersQuery } from '../../shared/models/admin.model';
import { environment } from '../../../../enviroments/enviroments';

export interface Paged<T> {
  meta: { total: number; page: number; limit: number; pages: number };
  data: T[];
}

@Injectable({ providedIn: 'root' })
export class AdminService {
  private base = `${environment.apiUrl}/admin/users`;

  constructor(private http: HttpClient) {}

  list(query: AdminUsersQuery): Observable<AdminUsersPage> {
    const params = new HttpParams({
      fromObject: {
        q: query.q ?? '',
        role: query.role ?? '',
        state: query.state ?? 'all',
        page: Number(query.page ?? 1),
        limit: Number((query as any).limit ?? query.pageSize ?? 10),
      },
    });

    return this.http
      .get<any>(this.base, { params, withCredentials: true })
      .pipe(map((api) => this.normalizePage(api)));
  }


  banUser(id: number, reason?: string, until?: string) {
    const body = {
      motivoBan: reason ?? null,
      hastaBan: until ?? null,
    };
    return this.http
      .patch<any>(`${this.base}/${id}/ban`, body, { withCredentials: true })
      .pipe(map((res) => this.normalizeUser(res)));
  }

  unbanUser(id: number) {
    return this.http
      .patch<any>(`${this.base}/${id}/unban`, {}, { withCredentials: true })
      .pipe(map((res) => this.normalizeUser(res)));
  }

  private normalizePage(api: any): AdminUsersPage {
    const meta = api?.meta ?? {};
    const rawItems = Array.isArray(api?.data)
      ? api.data
      : Array.isArray(api?.items)
      ? api.items
      : [];

    const total = Number(meta.total ?? api?.total ?? rawItems.length) || 0;
    const page = Number(meta.page ?? api?.page ?? 1) || 1;
    const limit = Number(meta.limit ?? api?.limit ?? (rawItems.length || 10)) || 10;
    const pages =
      Number(meta.pages ?? api?.pages ?? Math.max(1, Math.ceil(total / Math.max(1, limit)))) || 1;

    return {
      items: rawItems.map((u: any) => this.normalizeUser(u)),
      total,
      page,
      limit,
      pages,
    };
  }

  private normalizeUser(u: any): AdminUser {
    const createdRaw = u.createdAt ?? u.created_at ?? null;
    const updatedRaw = u.updatedAt ?? u.updated_at ?? null;
    return {
      id: Number(u.id ?? u.id_usuario ?? u.userId ?? 0),
      email: String(u.email ?? ''),
      rol: u.rol ?? u.role ?? 'jugador',
      nombre: u.nombre ?? u.name ?? null,
      fechaRegistro: this.toIso(createdRaw),
      lastLogin: this.toIso(updatedRaw),

      isActive: Boolean(u.isActive ?? u.activo ?? true),
      isBanned: Boolean(u.isBanned ?? u.baneado ?? false),
      bannedReason: null,
      bannedUntil: null,
    };
  }

  deleteUser(id: number) {
    return this.http.delete<any>(`${this.base}/${id}`, { withCredentials: true });
  }

  private toIso(v: any): string | null {
    if (!v) return null;
    if (v instanceof Date) return v.toISOString();
    if (typeof v === 'string') {
      const clean = v.split('.')[0]; // quita microsegundos
      const iso = clean.replace(' ', 'T') + 'Z';
      const d = new Date(iso);
      return isNaN(d.getTime()) ? null : d.toISOString();
    }
    return null;
  }
}
