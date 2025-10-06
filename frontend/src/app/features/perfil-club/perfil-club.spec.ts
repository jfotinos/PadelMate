import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PerfilClub } from './perfil-club';

describe('PerfilClub', () => {
  let component: PerfilClub;
  let fixture: ComponentFixture<PerfilClub>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PerfilClub]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PerfilClub);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
