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
      background: rgba(0, 0, 0, 0.7);
      backdrop-filter: blur(4px);
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 1000;
    }
    .modal-content {
      background: var(--bg, #1f1f1f);
      border: 1px solid rgba(183, 255, 45, 0.2);
      padding: 2rem;
      border-radius: 16px;
      max-width: 400px;
      width: 90%;
      text-align: center;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.6);
    }
    h2 {
      color: var(--text, #ededed);
      margin-bottom: 1rem;
    }
    p {
      color: var(--muted, #a1a1a1);
      margin-bottom: 1.5rem;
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
      border-radius: 12px;
      cursor: pointer;
      font-weight: 600;
      transition: all 0.3s ease;
    }
    .btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 16px rgba(0, 0, 0, 0.3);
    }
    .btn-primary {
      background: linear-gradient(135deg, var(--accent, #b7ff2d) 0%, #7ed321 100%);
      color: #000;
    }
    .btn-primary:hover {
      background: linear-gradient(135deg, #7ed321 0%, #5fa319 100%);
    }
    .btn-secondary {
      background: var(--panel, #2b2b2b);
      color: var(--text, #ededed);
      border: 1px solid rgba(255, 255, 255, 0.1);
    }
    .btn-secondary:hover {
      background: rgba(255, 255, 255, 0.1);
      border-color: var(--accent, #b7ff2d);
    }
    .btn-cancel {
      background: transparent;
      color: var(--muted, #a1a1a1);
      border: 1px solid rgba(255, 255, 255, 0.1);
    }
    .btn-cancel:hover {
      color: var(--text, #ededed);
      border-color: rgba(255, 255, 255, 0.2);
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
