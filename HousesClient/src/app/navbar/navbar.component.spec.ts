import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { NavbarComponent } from './navbar.component';
import { provideMockStore } from '@ngrx/store/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { UserSelectors } from '../../applicationStore';
import { Observable } from 'rxjs';

fdescribe('NavbarComponent', () => {
  // tslint:disable-next-line: prefer-const
  let actions: Observable<any>;
  let component: NavbarComponent;
  let fixture: ComponentFixture<NavbarComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      providers: [
        provideMockStore({
          selectors: [
            { selector: UserSelectors.GetUser, value: null },
            { selector: UserSelectors.GetUserLoggedIn, value: false },
          ],
        }),
        provideMockActions(() => actions),
      ],
      declarations: [NavbarComponent]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(NavbarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
