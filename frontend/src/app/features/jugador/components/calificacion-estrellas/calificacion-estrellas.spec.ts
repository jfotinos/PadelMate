import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CalificacionEstrellas } from './calificacion-estrellas';

describe('CalificacionEstrellas', () => {
  let component: CalificacionEstrellas;
  let fixture: ComponentFixture<CalificacionEstrellas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CalificacionEstrellas]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CalificacionEstrellas);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
