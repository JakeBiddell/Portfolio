import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { HouseThreadComponent } from './house-thread.component';

describe('HouseThreadComponent', () => {
  let component: HouseThreadComponent;
  let fixture: ComponentFixture<HouseThreadComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ HouseThreadComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(HouseThreadComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
