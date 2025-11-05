import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal, OnInit, OnDestroy } from '@angular/core';
import { RouterModule, Router, NavigationEnd } from '@angular/router';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';
import { DonutStats } from './ui/donut-stats/donut-stats';
import { HomePlayerService } from '../home-player.service';
import { TurnoAbiertoService } from '../services/turno-abierto.service';
import { formatSpanFechaHora } from '../../../../shared/utils/date-format';
import { TurnoAbierto } from '../../../../shared/models/turno.model';
import { JugadorMe, ProximaReserva, StatsJugador } from '../../../../shared/models/jugador.model';
import { TurnoCardComponent } from './ui/turno-card/turno-card';
import { TurnosModalComponent } from './ui/turnos-modal/turnos-modal';
import { NotificationService } from '../../../../core/services/notification.service';
import { TurnoEventsService } from '../../../../core/services/turno-events.service';

@Component({
  selector: 'app-home-player',
  standalone: true,
  imports: [CommonModule, RouterModule, DonutStats, TurnoCardComponent, TurnosModalComponent],
  templateUrl: './home-player.html',
  styleUrl: './home-player.scss',
})
export class HomePlayer implements OnInit, OnDestroy {
  private api = inject(HomePlayerService);
  private turnoService = inject(TurnoAbiertoService);
  private notif = inject(NotificationService);
  private router = inject(Router);
  private turnoEvents = inject(TurnoEventsService);
  private subscriptions = new Subscription();

  cargando = signal(true);
  cargandoTurnos = signal(false);
  error = signal<string | null>(null);
  modalVisible = signal(false);

  me = signal<JugadorMe | null>(null);
  prox = signal<ProximaReserva | null>(null);
  turnos = signal<{ id: number; club: string; nivel?: string; hora: string }[]>([]);
  stats = signal<StatsJugador | null>(null);

  turnosAbiertos = signal<TurnoAbierto[]>([]);
  turnosTop3 = computed(() => this.turnosAbiertos().slice(0, 3));

  saludo = computed(() => {
    const nombre = this.me()?.nombre || 'Invitado'.split(' ')[0];
    const h = new Date().getHours();
    return h < 12
      ? `Buenos días, ${nombre}`
      : h < 19
      ? `Buenas tardes, ${nombre}`
      : `Buenas noches, ${nombre}`;
  });

  ngOnInit() {
    this.load();
    this.loadTurnosAbiertos();
    
    // Recargar turnos abiertos al ir al home
    const navSub = this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: any) => {
        if (event.url === '/home' || event.url === '/jugador/home') {
          this.loadTurnosAbiertos();
        }
      });
    const eventSub = this.turnoEvents.solicitudActualizada$.subscribe((turnoId) => {
      this.loadTurnosAbiertos();
    });
    
    this.subscriptions.add(navSub);
    this.subscriptions.add(eventSub);
  }

  ngOnDestroy() {
    this.subscriptions.unsubscribe();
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

  loadTurnosAbiertos() {
    this.cargandoTurnos.set(true);
    this.turnoService.getTurnosAbiertos().subscribe({
      next: (turnos) => {
        this.turnosAbiertos.set(turnos);
        this.cargandoTurnos.set(false);
      },
      error: (err) => {
        console.error('Error al cargar turnos abiertos:', err);
        this.notif.error('No se pudieron cargar los turnos disponibles');
        this.cargandoTurnos.set(false);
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
    const jugador = this.me();
    
    // Verificar que el jugador esté autenticado (id > 0, no es el mock)
    if (!jugador || jugador.id <= 0) {
      this.notif.error('Debes iniciar sesión');
      return;
    }

    this.turnoService.solicitarUnirse({ idTurno: turnoId, idJugador: jugador.id }).subscribe({
      next: () => {
        this.notif.success('Solicitud enviada correctamente');
        this.turnosAbiertos.update(turnos => 
          turnos.map(t => 
            t.id === turnoId ? { ...t, slotsOcupados: t.slotsOcupados + 1 } : t
          )
        );
      },
      error: (err) => {
        console.error('Error al solicitar unirse:', err);
        this.notif.error(err.error?.message || 'No se pudo enviar la solicitud');
      },
    });
  }

  verTodosTurnos() {
    this.modalVisible.set(true);
  }

  cerrarModal() {
    this.modalVisible.set(false);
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
