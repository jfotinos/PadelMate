import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListaReservasPropiasComponent } from './lista-reservas-propias';

describe('ListaReservasPropias', () => {
  let component: ListaReservasPropiasComponent;
  let fixture: ComponentFixture<ListaReservasPropiasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaReservasPropiasComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListaReservasPropiasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
