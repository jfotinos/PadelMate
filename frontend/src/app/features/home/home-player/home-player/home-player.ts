import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { RouterModule } from '@angular/router';
import { DonutStats } from './ui/donut-stats/donut-stats';
import { HomePlayerService } from '../home-player.service';
import { formatSpanFechaHora } from '../../../../shared/utils/date-format';

@Component({
  selector: 'app-home-player',
  standalone: true,
  imports: [CommonModule, RouterModule, DonutStats],
  templateUrl: './home-player.html',
  styleUrl: './home-player.scss',
})
export class HomePlayer {
  private api = inject(HomePlayerService);

  cargando = signal(true);
  error = signal<string | null>(null);

  me = signal<{ nombre: string; email: string; avatarUrl?: string } | null>(null);
  prox = signal<{ club: string; cancha: string; fecha: string; hora: string } | null>(null);
  turnos = signal<{ id: number; club: string; nivel?: string; hora: string }[]>([]);
  stats = signal<{
    jugados: number;
    ganados: number;
    perdidos: number;
    racha: ('G' | 'P')[];
    winrate: number;
  } | null>(null);

  saludo = computed(() => {
    const nombre = this.me()?.nombre || 'Invitado'.split(' ')[0];
    const h = new Date().getHours();
    return h < 12
      ? `Buenos días, ${nombre}`
      : h < 19
      ? `Buenas tardes, ${nombre}`
      : `Buenas noches, ${nombre}`;
  });

  constructor() {
    this.load();
  }

  load() {
    this.cargando.set(true);
    this.error.set(null);
    this.api.all().subscribe({
      next: ({ me, proximaReserva, turnosAbiertos, stats }) => {
        this.me.set(me);
        this.prox.set(proximaReserva);
        this.turnos.set(turnosAbiertos);
        this.stats.set(stats);
        this.cargando.set(false);
      },
      error: (err) => {
        this.error.set('No se han podido cargar los datos. Intenta recargar la página.');
        this.cargando.set(false);
        console.error(err);
      },
    });
  }

  fFechaHora(fecha: string, hora: string) {
    return formatSpanFechaHora(fecha, hora);
  }
  verDetailsReserva() {
    /* this.router.navigateByUrl('/reservas/123'); */
  } //ruta de reserva
  unirme(turnoId: number) {
    console.log('Unirme al turno', turnoId);
  }
  goInicio() {
    console.log('Ir a inicio');
  }
  goReservas() {
    console.log('Ir a reservas');
  }
  goPerfil() {
    console.log('Ir a perfil');
  }
  goCancha() {
    console.log('Ir a cancha');
  }
  createReserva () { /*this.router.navigateByUrl(/reservas/create)*/ } //ruta de crear reserva
  logout() {
    console.log('Logout');
  }

  getInitials(name?: string | null): string {
    const n = (name ?? '').trim();
    if (!n) return '';
    return n
      .split(/\s+/)
      .slice(0, 2)
      .map((p) => p.charAt(0))
      .join('')
      .toUpperCase();
  }
}
