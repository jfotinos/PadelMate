import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DonutStats } from './donut-stats';

describe('DonutStats', () => {
  let component: DonutStats;
  let fixture: ComponentFixture<DonutStats>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DonutStats]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DonutStats);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
