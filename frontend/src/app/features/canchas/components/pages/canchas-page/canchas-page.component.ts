import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CanchaListComponent } from '../../cancha-list/cancha-list.component';
import { ClubSearchComponent } from '../../club-search/club-search.component';
import { Club, ClubService } from '../../services/clubes.service';

@Component({
    selector: 'app-canchas-page',
    standalone: true,
    imports: [CommonModule, ClubSearchComponent, CanchaListComponent],
    templateUrl: './canchas-page.component.html',
    styleUrls: ['./canchas-page.component.scss']
})
export class CanchasPageComponent implements OnInit {
    allClubs: Club[] = [];
    filteredClubs: Club[] = [];

    constructor(private clubService: ClubService) { }

    ngOnInit() {
        this.loadClubs();
    }

    loadClubs() {
        this.clubService.getClubs().subscribe({
            next: (clubs: Club[]) => {
                this.allClubs = clubs;
                this.filteredClubs = [...clubs];
            },
            error: (err) => {
                console.error('Error al cargar los clubes:', err);

            }
        });
    }


    onClubSelected(selection: { name: string; city: string; }) {
        this.filteredClubs = this.allClubs.filter(club => {
            const matchesName = selection.name
                ? club.nombreClub.toLowerCase().includes(selection.name.toLowerCase())
                : true;

            const matchesCity = selection.city
                ? club.ciudad?.nombre.toLowerCase() === selection.city.toLowerCase()
                : true;

            return matchesName && matchesCity;
        });
    }


    onReservarCancha(clubId: number) {
        console.log('Reservar club con ID:', clubId);
        this.redirectToReserva(clubId);

    }

    redirectToReserva(clubId: number) {
        window.location.href = `/canchas/reserva?clubId=${clubId}`;
    }


}