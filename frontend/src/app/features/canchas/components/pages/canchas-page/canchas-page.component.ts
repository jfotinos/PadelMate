import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CanchaListComponent } from '../../cancha-list/cancha-list.component';
import { ClubSearchComponent } from '../../club-search/club-search.component'; // Importar

@Component({
    selector: 'app-canchas-page',
    standalone: true,
    imports: [
        CommonModule,
        CanchaListComponent,
        ClubSearchComponent // Añadir a imports
    ],
    templateUrl: './canchas-page.component.html',
    styleUrls: ['./canchas-page.component.scss']
})
export class CanchasPageComponent {

}