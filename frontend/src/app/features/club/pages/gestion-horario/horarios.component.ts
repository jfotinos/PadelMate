import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Horario {
  dia: string;
  horaInicio: string;
  horaFin: string;
  duracion: number;
}

@Component({
  selector: 'app-horarios',
  standalone: true, // 👈 importante si lo importás por rutas
  imports: [
    CommonModule, // 👈 habilita *ngFor, *ngIf, etc.
    FormsModule   // 👈 habilita [(ngModel)] y binding en inputs
  ],
  templateUrl: './horarios.component.html',
  styleUrls: ['./horarios.component.scss']
})
export class HorariosComponent implements OnInit {
  horarios: Horario[] = [];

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
    this.horarios[index] = { ...horario, [field]: value };
  }

  guardarCambios(): void {
    console.log('Horarios actualizados:', this.horarios);
  }
}
