import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-club-search',
    standalone: true,          // << importante
    imports: [CommonModule, FormsModule], // << aquí los imports necesarios
    templateUrl: './club-search.component.html',
    styleUrls: ['./club-search.component.scss']
})
export class ClubSearchComponent {
    searchTerm: string = '';
    selectedCity: string = '';
    selectedDate: string = '';

    cities: string[] = ['Paraná', 'Concordia', 'Santa Fe', 'Rosario'];

    @Output() clubSelected = new EventEmitter<{ name: string; city: string; date: string }>();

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
