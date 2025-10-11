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
            nombre: 'Cancha Central',
            tipo: 'Padel',

            direccion: 'Av. Libertador 123, Buenos Aires',
            imagen: 'https://media.istockphoto.com/id/1473484607/photo/young-people-playing-padel-tennis.jpg?s=2048x2048&w=is&k=20&c=ppAr-LdRDNdjRVgcZolD9m83y_nVC37oiw5ctVLsWVw='
        },
        {
            id: 2,
            nombre: 'Cancha Norte',
            tipo: 'Padel',
            direccion: 'Calle Falsa 456, Buenos Aires',
            imagen: 'https://media.istockphoto.com/id/1473484607/photo/young-people-playing-padel-tennis.jpg?s=2048x2048&w=is&k=20&c=ppAr-LdRDNdjRVgcZolD9m83y_nVC37oiw5ctVLsWVw='
        },
        {
            id: 3,
            nombre: 'Cancha Sur',
            tipo: 'Padel 2',

            direccion: 'Boulevard España 789, Buenos Aires',
            imagen: 'https://media.istockphoto.com/id/1473484607/photo/young-people-playing-padel-tennis.jpg?s=2048x2048&w=is&k=20&c=ppAr-LdRDNdjRVgcZolD9m83y_nVC37oiw5ctVLsWVw='
        },
        {
            id: 4,
            nombre: 'Cancha Este',
            tipo: 'Padel 3',

            direccion: 'Av. Córdoba 321, Buenos Aires',
            imagen: 'https://media.istockphoto.com/id/1473484607/photo/young-people-playing-padel-tennis.jpg?s=2048x2048&w=is&k=20&c=ppAr-LdRDNdjRVgcZolD9m83y_nVC37oiw5ctVLsWVw='
        },
        {
            id: 5,
            nombre: 'Cancha Oeste',
            tipo: 'Padel',

            direccion: 'Calle San Martín 555, Buenos Aires',
            imagen: 'https://media.istockphoto.com/id/1473484607/photo/young-people-playing-padel-tennis.jpg?s=2048x2048&w=is&k=20&c=ppAr-LdRDNdjRVgcZolD9m83y_nVC37oiw5ctVLsWVw='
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