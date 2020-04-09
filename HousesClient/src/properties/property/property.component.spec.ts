import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { MockStore, provideMockStore } from '@ngrx/store/testing';

import { PropertyComponent } from './property.component';
import { PropertyThreadSelectors } from 'src/applicationStore';
import { NewProperty } from 'src/common';

fdescribe('PropertyComponent', () => {
  let component: PropertyComponent;
  let fixture: ComponentFixture<PropertyComponent>;
  let mockStore: MockStore;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [PropertyComponent],
      providers: [
        provideMockStore({
          selectors: [
            { selector: PropertyThreadSelectors.GetSelectedProperty, value: NewProperty() }
          ]
        })
      ]
    })
      .compileComponents();
    mockStore = TestBed.inject(MockStore);
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PropertyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
