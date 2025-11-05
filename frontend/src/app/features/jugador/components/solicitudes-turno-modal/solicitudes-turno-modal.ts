import { Component, Input, Output, EventEmitter, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DetalleTurno } from '../../../../shared/models/turno.model';

@Component({
    selector: 'app-solicitudes-turno-modal',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './solicitudes-turno-modal.html',
    styleUrls: ['./solicitudes-turno-modal.scss']
})
export class SolicitudesTurnoModalComponent {
    @Input() solicitudes: DetalleTurno[] = [];
    @Input() visible: boolean = false;
    @Input() isOwner: boolean = false; // Indica si el usuario actual es el dueño del turno
    @Input() procesando: boolean = false; // Indica si se está procesando una acción
    @Output() close = new EventEmitter<void>();
    @Output() aceptar = new EventEmitter<number>(); 
    @Output() rechazar = new EventEmitter<number>(); 


    get solicitudesOrdenadas(): DetalleTurno[] {
        const orden = { 'seleccionado': 1, 'disponible': 2, 'cancelado': 3 };
        return [...this.solicitudes].sort((a, b) => orden[a.estado] - orden[b.estado]);
    }

    onClose() {
        this.close.emit();
    }

    onAceptar(solicitudId: number) {
        this.aceptar.emit(solicitudId);
    }

    onRechazar(solicitudId: number) {
        this.rechazar.emit(solicitudId);
    }

    onBackdropClick(event: MouseEvent) {
        if ((event.target as HTMLElement).classList.contains('modal-backdrop')) {
            this.onClose();
        }
    }

    puedeModificar(estado: string): boolean {
        return this.isOwner && estado === 'disponible';
    }

    getEstadoBadgeClass(estado: string): string {
        switch (estado) {
        case 'seleccionado': return 'status confirmada';
        case 'disponible': return 'status pendiente';
        case 'cancelado': return 'status cancelada';
        default: return 'status';
        }
    }

    getEstadoTexto(estado: string): string {
        switch (estado) {
        case 'seleccionado': return 'Confirmado';
        case 'disponible': return 'En espera';
        case 'cancelado': return 'Cancelado';
        default: return estado;
        }
    }

    getInitials(nombre: string): string {
        return nombre
        .split(' ')
        .slice(0, 2)
        .map(n => n.charAt(0))
        .join('')
        .toUpperCase();
    }
    }