import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomePlayer } from './home-player';

describe('HomePlayer', () => {
  let component: HomePlayer;
  let fixture: ComponentFixture<HomePlayer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomePlayer]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HomePlayer);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
