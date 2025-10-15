import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-reservation-type-modal',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="modal-overlay" *ngIf="isVisible" (click)="closeModal()">
      <div class="modal-content" (click)="$event.stopPropagation()">
        <h2>{{ title }}</h2>
        <p>{{ message }}</p>
        <div class="modal-buttons">
          <button class="btn btn-secondary" (click)="selectType('cerrado')">Cerrada</button>
          <button class="btn btn-primary" (click)="selectType('abierto')">Abierta</button>
          <button class="btn btn-cancel" (click)="closeModal()">Cancelar</button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .modal-overlay {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.5);
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 1000;
    }
    .modal-content {
      background: var(--bg-card);
      padding: 2rem;
      border-radius: 8px;
      max-width: 400px;
      width: 90%;
      text-align: center;
    }
    .modal-buttons {
      display: flex;
      gap: 1rem;
      justify-content: center;
      margin-top: 1.5rem;
    }
    .btn {
      padding: 0.75rem 1.5rem;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-weight: 500;
      transition: transform 0.2s ease, box-shadow 0.2s ease;
    }
    .btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
    }
    .btn-primary {
      background: var(--green);
      color: #000;
    }
    .btn-secondary {
      background: #000;
      color: #fff;
    }
    .btn-cancel {
      background: transparent;
      color: var(--text-muted);
      box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
    }
  `]
})
export class ReservationTypeModalComponent {
  @Input() isVisible = false;
  @Input() title = 'Tipo de Reserva';
  @Input() message = '¿Quieres que la reserva sea abierta (otros jugadores pueden unirse) o cerrada (solo para ti)?';

  @Output() typeSelected = new EventEmitter<'abierto' | 'cerrado'>();
  @Output() closed = new EventEmitter<void>();

  selectType(type: 'abierto' | 'cerrado') {
    this.typeSelected.emit(type);
    this.closeModal();
  }

  closeModal() {
    this.isVisible = false;
    this.closed.emit();
  }
}
