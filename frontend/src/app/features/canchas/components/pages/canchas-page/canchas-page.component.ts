import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Cancha, CanchaListComponent } from '../../cancha-list/cancha-list.component';
import { ClubSearchComponent } from '../../club-search/club-search.component'; // Importar

@Component({
    selector: 'app-canchas-page',
    standalone: true,
    imports: [CommonModule, ClubSearchComponent, CanchaListComponent],
    templateUrl: './canchas-page.component.html',
    styleUrls: ['./canchas-page.component.scss']
})
export class CanchasPageComponent {
    // Array de ejemplo hardcodeado de canchas
    allCanchas: Cancha[] = [
        {
            id: 1,
            nombre: 'Club Central',
            tipo: 'Club de Padel',
            direccion: 'Av. Libertador 123, Buenos Aires',
            imagen: 'https://tse2.mm.bing.net/th/id/OIP.IHTU8bsU1qYPPldx3bwW2wHaHa?pid=Api'
        },
        {
            id: 2,
            nombre: 'Club Norte',
            tipo: 'Club de Tenis y Padel',
            direccion: 'Calle Falsa 456, Buenos Aires',
            imagen: 'https://tse3.mm.bing.net/th/id/OIP.7lJJYVQKkNkejdctuoj31gHaEa?pid=Api'
        },
        {
            id: 3,
            nombre: 'Club del Sur',
            tipo: 'Club Deportivo',
            direccion: 'Boulevard España 789, Buenos Aires',
            imagen: 'https://tse4.mm.bing.net/th/id/OIP.xlkD2LhgNKOuZ0mtRAR2jwHaFj?pid=Api'
        },
        {
            id: 4,
            nombre: 'Club Este',
            tipo: 'Centro Deportivo',
            direccion: 'Av. Córdoba 321, Buenos Aires',
            imagen: 'https://tse3.mm.bing.net/th/id/OIP.QbmUaDXRa4pd87UH5yIxDQHaDv?pid=Api'
        },
        {
            id: 5,
            nombre: 'Club Oeste',
            tipo: 'Club Social y Deportivo',
            direccion: 'Calle San Martín 555, Buenos Aires',
            imagen: 'https://tse2.mm.bing.net/th/id/OIP.pXYvbkOBO4EfQ6j8UclXawHaE8?pid=Api'
        }
    ];




    filteredCanchas: Cancha[] = [...this.allCanchas];

    // Función que recibe la selección del ClubSearchComponent
    onClubSelected(selection: { name: string; city: string; date: string }) {
        // Filtramos solo por nombre de cancha como ejemplo
        if (selection.name) {
            this.filteredCanchas = this.allCanchas.filter(c =>
                c.nombre.toLowerCase().includes(selection.name.toLowerCase())
            );
        } else {
            this.filteredCanchas = [...this.allCanchas];
        }
    }
}