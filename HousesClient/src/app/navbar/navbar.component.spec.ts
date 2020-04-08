import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideMockStore } from '@ngrx/store/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Observable } from 'rxjs';

import { NavbarComponent } from './navbar.component';
import { UserSelectors } from 'src/applicationStore';
import { User } from 'src/common';

describe('NavbarComponent', () => {
  // tslint:disable-next-line: prefer-const
  let actions: Observable<any>;
  let component: NavbarComponent;
  let fixture: ComponentFixture<NavbarComponent>;
  const testUser: User = {
    ID: '00000000-0000-0000-0000-000000000000',
    Username: 'Test123',
    FirstName: 'Test',
    LastName: '123',
    Address: null,
  };
  beforeEach(async(() => {
    TestBed.configureTestingModule({
      providers: [
        provideMockStore({
          selectors: [
            { selector: UserSelectors.GetUser, value: testUser },
            { selector: UserSelectors.GetUserLoggedIn, value: true },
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

  it('should have testUser in $user', (done) => {
    fixture.whenStable().then(() => {
      component.user$.subscribe(value => expect(value).toEqual(testUser));
      done();
    });
  });

  it('should display testUser first and last name in userDropdown', () => {
    const userDropdown = fixture.debugElement.query(By.css('#userDropdown'));
    expect(userDropdown.nativeElement.textContent.trim()).toBe(`${testUser.FirstName} ${testUser.LastName}`);
  });

});
