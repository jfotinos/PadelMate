import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListaSolicitudesComponent } from './lista-solicitudes';

describe('ListaSolicitudes', () => {
  let component: ListaSolicitudesComponent;
  let fixture: ComponentFixture<ListaSolicitudesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaSolicitudesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListaSolicitudesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
