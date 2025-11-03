import { Component, computed, effect, inject, signal } from '@angular/core';
import { NotificationService } from '../../core/services/notification.service';
import { AdminUser, AdminUsersPage, AdminUsersQuery } from '../../shared/models/admin.model';
import { AdminService } from '../../core/services/admin.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin-panel',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin.html',
  styleUrl: './admin.scss',
})
export class Admin {
  private api = inject(AdminService);
  private notif = inject(NotificationService);

  q = signal<string>('');
  role = signal<'' | 'jugador' | 'club' | 'admin'>('');
  state = signal<'all' | 'active' | 'inactive' | 'banned'>('all');
  page = signal<number>(1);
  pageSize = signal<number>(10);

  cargando = signal<boolean>(false);
  data = signal<{ items: any[]; total: number; meta?: any }>({ items: [], total: 0 });
  error = signal<string | null>(null);

  totalPages(): number {
    const meta = this.data().meta ?? {};
    const pages = Number(meta.pages);
    const total = Number(meta.total ?? this.data().total ?? 0);
    const limit = Number(meta.limit ?? this.pageSize());
    const lim = !Number.isNaN(limit) && limit > 0 ? limit : 10;
    if (!Number.isNaN(pages) && pages > 0) return pages;
    return Math.max(1, Math.ceil(total / lim));
  }

  private readonly ventana = 5;

  constructor() {
    effect(() => {
      this.q();
      this.role();
      this.state();
      this.page();
      this.pageSize();
      this.fetch();
    });
  }

  fetch() {
    this.cargando.set(true);
    const q = {
      page: this.page(),
      pageSize: this.pageSize(), // o 'limit' si tu backend usa ese nombre
      // ...otros filtros
    };

    this.api.list(q).subscribe({
      next: (res: any) => {
        const items = res?.data ?? res?.items ?? [];
        const meta = res?.meta ?? {
          total: res?.total,
          pages: res?.pages,
          limit: res?.limit,
          page: res?.page,
        };
        const total = Number(meta?.total ?? items.length ?? 0);
        if (!Number.isNaN(meta?.limit)) this.pageSize.set(Number(meta.limit));
        if (!Number.isNaN(meta?.page)) this.page.set(Number(meta.page));
        this.data.set({ items, total, meta });
        this.cargando.set(false);
      },
      error: (err) => {
        console.error('[admin] list error', err);
        this.error.set('No se pudo cargar la lista de usuarios');
        this.cargando.set(false);
      },
    });
  }

  onSearchEnter(e: KeyboardEvent) {
    if (e.key === 'Enter') {
      this.page.set(1);
    }
  }
  clearSearch() {
    this.q.set('');
    this.page.set(1);
  }

  ban(u: AdminUser) {
    if (!confirm(`¿Banear al usuario ${u.email}?`)) {
      return;
    }
    const prev = { ...u };
    this.optimisticUpdate(u.id, {
      isBanned: true,
      bannedReason: null,
      bannedUntil: null,
    });

    this.api.banUser(u.id).subscribe({
      next: (saved) => this.notif.success(`Usuario ${saved.email} baneado correctamente.`),
      error: (err) => {
        this.rollback(prev);
        this.notif.error('No se pudo banear');
        console.error(err);
      },
    });
  }

  unban(u: AdminUser) {
    if (!confirm(`¿Seguro que deseas desbanear al usuario ${u.email}?`)) {
      return;
    }
    const prev = { ...u };
    this.optimisticUpdate(u.id, { isBanned: false, bannedReason: null, bannedUntil: null });

    this.api.unbanUser(u.id).subscribe({
      next: (saved) => {
        this.notif.success(`Usuario ${saved.email} desbaneado correctamente.`);
      },
      error: (err) => {
        this.notif.error(err?.error?.message || 'Error desconocido al desbanear el usuario');
        this.optimisticUpdate(u.id, {
          isBanned: prev.isBanned,
          bannedReason: prev.bannedReason,
          bannedUntil: prev.bannedUntil,
        });
      },
    });
  }

  //Paginacion
  prevPage() {
    if (this.page() > 1) {
      this.page.set(this.page() - 1);
    }
  }

  paginasVisibles(): number[] {
    const total = this.totalPages();
    const actual = this.page();
    const win = Math.max(3, this.ventana);

    if (total <= win) return Array.from({ length: total }, (_, i) => i + 1);

    const half = Math.floor(win / 2);
    let start = Math.max(1, actual - half);
    let end = start + win - 1;

    if (end > total) {
      end = total;
      start = Math.max(1, end - win + 1);
    }
    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  }

  nextPage() {
    if (this.page() < this.totalPages()) {
      this.page.set(this.page() + 1);
    }
  }

  cambiarPagina(nueva: number) {
    const total = this.totalPages();
    const destino = Math.min(Math.max(1, nueva), total);
    if (destino === this.page()) return;
    this.page.set(destino);
    this.fetch(); // asegúrate de que envíe page/limit al servicio
  }

  goTo(p: number) {
    if (p >= 1 && p <= this.totalPages()) {
      this.page.set(p);
    }
  }

  private optimisticUpdate(id: number, patch: Partial<AdminUser>) {
    const d = this.data();
    if (!d) return;
    const items = d.items.map((it) => (it.id === id ? { ...it, ...patch } : it));
    this.data.set({ ...d, items });
  }

  getDate(v: string | Date | null | undefined): Date | null {
    if (!v) return null;
    try {
      return v instanceof Date ? v : new Date(v);
    } catch {
      return null;
    }
  }

  getUpdated(u: any): string | Date | null {
    return u?.updatedAt ?? u?.updated_at ?? u?.lastLogin ?? null;
  }

  deleteUser(u: any) {
    if (!confirm(`¿Eliminar al usuario ${u.email}? Esta acción es irreversible.`)) {
      return;
    }
    const prev = { ...u };
    this.optimisticUpdate(u.id, { isActive: false });
    this.api.deleteUser(u.id).subscribe({
      next: () => {
        this.notif.success(`Usuario ${u.email} eliminado correctamente.`);
        this.fetch();
      },
      error: (err) => {
        this.rollback(prev);
        this.notif.error('No se pudo eliminar el usuario');
        console.error(err);
      },
    });
  }

  private rollback(prev: AdminUser) {
    const d = this.data();
    if (!d) return;
    const items = d.items.map((it) => (it.id === prev.id ? prev : it));
    this.data.set({ ...d, items });
  }
}
