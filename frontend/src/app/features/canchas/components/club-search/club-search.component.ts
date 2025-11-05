import { Component, EventEmitter, Output, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CiudadService, Ciudad } from '../services/ciudad.service';

@Component({
    selector: 'app-club-search',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './club-search.component.html',
    styleUrls: ['./club-search.component.scss']
})
export class ClubSearchComponent implements OnInit {
    searchTerm: string = '';
    selectedCity: string = '';
    selectedDate: string = '';

    cities: Ciudad[] = [];

    @Output() clubSelected = new EventEmitter<{ name: string; city: string; date: string }>();

    constructor(private ciudadService: CiudadService) { }

    ngOnInit() {
        this.loadCiudades();
    }

    private loadCiudades() {
        this.ciudadService.getCiudades().subscribe({
            next: (data) => {
                this.cities = data.filter(c => c.activo); // solo las activas
            },
            error: (err) => {
                console.error('Error al cargar ciudades:', err);
            }
        });
    }

    onSearchChange() { this.emitSelection(); }
    onCityChange() { this.emitSelection(); }
    onDateChange() { this.emitSelection(); }

    private emitSelection() {
        this.clubSelected.emit({
            name: this.searchTerm,
            city: this.selectedCity,
            date: this.selectedDate
        });
    }
}
