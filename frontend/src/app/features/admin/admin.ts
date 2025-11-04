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
  data = signal<AdminUsersPage | null>(null);
  error = signal<string | null>(null);

  totalPages = computed(() => this.data()?.pages ?? 1);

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
    this.error.set(null);

    const q: AdminUsersQuery = {
      q: this.q(),
      role: this.role(),
      state: this.state(),
      page: this.page(),
      limit: this.pageSize(), 
    };

    this.api.list(q).subscribe({
      next: (res) => {
        this.data.set(res);
        this.page.set(res.page);
        this.pageSize.set(res.limit); 
        this.cargando.set(false);
      },
      error: (err) => {
        this.error.set(err?.error?.message || 'Error desconocido al cargar usuarios');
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
    if (!confirm(`Deshabilitar al usuario ${u.email}?`)) {
      return;
    }
    const prev = { ...u };
    this.optimisticUpdate(u.id, {
      isBanned: true,
      bannedReason: null,
      bannedUntil: null,
    });

    this.api.banUser(u.id).subscribe({
      next: (saved) => this.notif.success(`Usuario ${saved.email} deshabilitado correctamente.`),
      error: (err) => {
        this.rollback(prev);
        this.notif.error('No se pudo deshabilitar el usuario');
        console.error(err);
      },
    });
  }

  unban(u: AdminUser) {
    if (!confirm(`¿Seguro que deseas habilitar al usuario ${u.email}?`)) {
      return;
    }
    const prev = { ...u };
    this.optimisticUpdate(u.id, { isBanned: false, bannedReason: null, bannedUntil: null });

    this.api.unbanUser(u.id).subscribe({
      next: (saved) => {
        this.notif.success(`Usuario ${saved.email} habilitado correctamente.`);
      },
      error: (err) => {
        this.notif.error(err?.error?.message || 'Error desconocido al habilitar el usuario');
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

  nextPage() {
    if (this.page() < this.totalPages()) {
      this.page.set(this.page() + 1);
    }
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