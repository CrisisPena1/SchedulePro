import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ScheduleProComponentComponent } from './schedule-pro-component.component';

describe('ScheduleProComponentComponent', () => {
  let component: ScheduleProComponentComponent;
  let fixture: ComponentFixture<ScheduleProComponentComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ScheduleProComponentComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ScheduleProComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
