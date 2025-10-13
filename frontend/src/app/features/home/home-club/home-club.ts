import { HttpClient } from '@angular/common/http';
import { Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';

type NextReserva = {
  id: number;
  fecha: string;
  hora: string;
  jugador: string;
  cancha: string;
};

type ClubDashboard = {
  nombreClub: string;
  reservasHoy: number;
  canchasDisponibles: number;
  proximaReserva: NextReserva[];
};

@Component({
  selector: 'app-home-club',
  standalone: true,
  imports: [],
  templateUrl: './home-club.html',
  styleUrl: './home-club.scss'
})
export class HomeClub {
  private http = inject(HttpClient);
  private router = inject(Router);

  cargando = signal(true);
  error = signal<string | null>(null);
  data = signal<ClubDashboard | null>(null);

  nombreClub = computed(() => this.data()?.nombreClub ?? 'Club');
  reservasHoy = computed(() => this.data()?.reservasHoy ?? 0);
  canchasDisponibles = computed(() => this.data()?.canchasDisponibles ?? 0);
  proximaReserva = computed(() => this.data()?.proximaReserva ?? []);

  constructor () {
    this.load();
  }

  load () {
    this.cargando.set(true);
    this.error.set(null);

    this.http.get<ClubDashboard>('http://localhost:3000/club/dashboard').subscribe({
      next: (res) => this.data.set(res),
      error: (err) => this.error.set(err.message || 'Error al cargar los datos'),
      complete: () => this.cargando.set(false)
    });
  }

  verTodas() { this.router.navigate(['/club/reservas']); }
  nuevoTurno() { this.router.navigate(['/club/reservas/nuevo']); }
  cargaMasiva() { this.router.navigate(['/club/canchas/carga-masiva']); }
  irReservas(id: number) { this.router.navigate(['/club/reservas', id]) };
}
