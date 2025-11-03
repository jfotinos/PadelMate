import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HorarioService } from '../../../../services/horarios.service';
import { NotificationService } from '../../../../core/services/notification.service';
import { lastValueFrom } from 'rxjs';

interface Horario {
  dia: string;
  horaInicio: string;
  horaFin: string;
  duracion: number;
}

@Component({
  selector: 'app-horarios',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './horarios.component.html',
  styleUrls: ['./horarios.component.scss']
})
export class HorariosComponent implements OnInit {
  horarios: Horario[] = [];

  constructor(
    private notificationService: NotificationService,
    private horarioService: HorarioService
  ) { }

  ngOnInit(): void {
    this.horarios = [
      { dia: 'Lunes', horaInicio: '08:00:00', horaFin: '11:00:00', duracion: 60 },
      { dia: 'Martes', horaInicio: '08:00:00', horaFin: '11:00:00', duracion: 60 },
      { dia: 'Miércoles', horaInicio: '08:00:00', horaFin: '11:00:00', duracion: 60 },
      { dia: 'Jueves', horaInicio: '08:00:00', horaFin: '11:00:00', duracion: 60 },
      { dia: 'Viernes', horaInicio: '08:00:00', horaFin: '11:00:00', duracion: 60 },
      { dia: 'Sábado', horaInicio: '08:00:00', horaFin: '11:00:00', duracion: 60 },
      { dia: 'Domingo', horaInicio: '08:00:00', horaFin: '11:00:00', duracion: 60 }
    ];
  }

  onInputChange(index: number, field: keyof Horario, value: Horario[keyof Horario]): void {
    const horario = this.horarios[index];
    if (!horario) return;
    // Reasignar objeto y array para que Angular detecte cambios
    this.horarios[index] = { ...horario, [field]: value };
    this.horarios = [...this.horarios];
  }

  async guardarCambios(): Promise<void> {
    if (!this.horarios.length) return;

    console.log('Horarios actualizados:', this.horarios);

    try {
      // Convertimos Observable a Promise de forma segura
      await lastValueFrom(this.horarioService.actualizarHorarios({ horarios: this.horarios }));
      this.notificationService.success('Horarios actualizados correctamente.', 'Éxito de Horario');
    } catch (error: any) {
      console.error('Error al actualizar horarios:', error);
      this.notificationService.error('Error al actualizar horarios.', 'Error de Horarios');
    }
  }
}
