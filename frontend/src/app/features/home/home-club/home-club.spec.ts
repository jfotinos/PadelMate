import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomeClub } from './home-club';

describe('HomeClub', () => {
  let component: HomeClub;
  let fixture: ComponentFixture<HomeClub>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeClub]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HomeClub);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
