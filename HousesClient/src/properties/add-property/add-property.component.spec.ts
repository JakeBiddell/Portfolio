import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { ofType } from '@ngrx/effects';
import { provideMockStore, MockStore } from '@ngrx/store/testing';

import { AddPropertyComponent } from './add-property.component';
import { PropertySelectors, PropertyActionTypes } from 'src/applicationStore';

describe('AddPropertyComponent', () => {
  let component: AddPropertyComponent;
  let fixture: ComponentFixture<AddPropertyComponent>;
  let mockStore: MockStore;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [AddPropertyComponent],
      providers: [
        provideMockStore({
          selectors: [
            { selector: PropertySelectors.GetPropertyLoading, value: false }
          ],
        })
      ],
    })
      .compileComponents();
    mockStore = TestBed.inject(MockStore);
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AddPropertyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display register button if GetPropertyLoading equals false', () => {
    mockStore.overrideSelector(PropertySelectors.GetPropertyLoading, false);
    mockStore.refreshState();
    fixture.detectChanges();
    const button = fixture.debugElement.query(By.css('#saveButton'));
    expect(button).toBeTruthy();
  });

  it('should not display register button if GetPropertyLoading equals true', () => {
    mockStore.overrideSelector(PropertySelectors.GetPropertyLoading, true);
    mockStore.refreshState();
    fixture.detectChanges();
    const button = fixture.debugElement.query(By.css('#saveButton'));
    expect(button).toBeFalsy();
  });

  it('should display spinner if GetPropertyLoading equals true', () => {
    mockStore.overrideSelector(PropertySelectors.GetPropertyLoading, true);
    mockStore.refreshState();
    fixture.detectChanges();
    const button = fixture.debugElement.query(By.css('#spinner'));
    expect(button).toBeTruthy();
  });

  it('should not display spinner if GetPropertyLoading equals false', () => {
    mockStore.overrideSelector(PropertySelectors.GetPropertyLoading, false);
    mockStore.refreshState();
    fixture.detectChanges();
    const button = fixture.debugElement.query(By.css('#spinner'));
    expect(button).toBeFalsy();
  });

  it('should dispatch AddProperty action on button click', (done) => {
    mockStore.scannedActions$.pipe(ofType(PropertyActionTypes.Add)).subscribe(() => {
      done();
    });
    mockStore.overrideSelector(PropertySelectors.GetPropertyLoading, false);
    mockStore.refreshState();
    fixture.detectChanges();
    const button = fixture.debugElement.query(By.css('#saveButton')).nativeElement;
    button.click();
  });
});
