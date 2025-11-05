import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TurnoAbierto } from '../../../../../../shared/models/turno.model';
import { TurnoCardComponent } from '../turno-card/turno-card';

@Component({
  selector: 'app-turnos-modal',
  standalone: true,
  imports: [CommonModule, TurnoCardComponent],
  templateUrl: './turnos-modal.html',
  styleUrls: ['./turnos-modal.scss']
})
export class TurnosModalComponent implements OnInit {
  @Input() turnos: TurnoAbierto[] = [];
  @Input() visible: boolean = false;
  @Output() close = new EventEmitter<void>();
  @Output() unirse = new EventEmitter<number>();

  // Paginación
  itemsPorPagina = 6;
  paginaActual = 1;
  turnosPaginados: TurnoAbierto[] = [];
  totalPaginas = 0;

  ngOnInit() {
    this.calcularPaginacion();
  }

  ngOnChanges() {
    this.calcularPaginacion();
  }

  calcularPaginacion() {
    this.totalPaginas = Math.ceil(this.turnos.length / this.itemsPorPagina);
    this.actualizarPaginaActual();
  }

  actualizarPaginaActual() {
    const inicio = (this.paginaActual - 1) * this.itemsPorPagina;
    const fin = inicio + this.itemsPorPagina;
    this.turnosPaginados = this.turnos.slice(inicio, fin);
  }

  cambiarPagina(pagina: number) {
    if (pagina < 1 || pagina > this.totalPaginas) return;
    this.paginaActual = pagina;
    this.actualizarPaginaActual();
  }

  get paginasVisibles(): number[] {
    const paginas: number[] = [];
    const maxVisible = 5;
    
    let inicio = Math.max(1, this.paginaActual - Math.floor(maxVisible / 2));
    let fin = Math.min(this.totalPaginas, inicio + maxVisible - 1);
    
    if (fin - inicio < maxVisible - 1) {
      inicio = Math.max(1, fin - maxVisible + 1);
    }

    for (let i = inicio; i <= fin; i++) {
      paginas.push(i);
    }

    return paginas;
  }

  onClose() {
    this.close.emit();
  }

  onUnirse(turnoId: number) {
    this.unirse.emit(turnoId);
  }

  onBackdropClick(event: MouseEvent) {
    if ((event.target as HTMLElement).classList.contains('modal-backdrop')) {
      this.onClose();
    }
  }
}
