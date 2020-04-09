import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { ofType } from '@ngrx/effects';
import { MockStore, provideMockStore } from '@ngrx/store/testing';

import { HouseThreadComponent } from './house-thread.component';
import { PropertyThreadActionTypes, PropertyThreadSelectors } from 'src/applicationStore';

describe('HouseThreadComponent', () => {
  let component: HouseThreadComponent;
  let fixture: ComponentFixture<HouseThreadComponent>;
  let mockStore: MockStore;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [HouseThreadComponent],
      providers: [
        provideMockStore({
          selectors: [
            { selector: PropertyThreadSelectors.GetPropertyThreadLoading, value: false },
            { selector: PropertyThreadSelectors.GetProperties, value: [] }
          ]
        })
      ]
    })
      .compileComponents();
    mockStore = TestBed.inject(MockStore);
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(HouseThreadComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should dispatch Load Action on init', (done) => {
    mockStore.scannedActions$.pipe(ofType(PropertyThreadActionTypes.load)).subscribe(() => {
      done();
    });
  });

});
