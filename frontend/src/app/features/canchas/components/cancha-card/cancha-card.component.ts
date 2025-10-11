import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-cancha-card',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './cancha-card.component.html',
    styleUrls: ['./cancha-card.component.scss']
})
export class CanchaCardComponent {
    // Aquí recibirías los datos de una cancha específica, por ejemplo, usando @Input()
}