import { DebugElement } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { ofType } from '@ngrx/effects';
import { provideMockStore, MockStore } from '@ngrx/store/testing';
import { Observable } from 'rxjs';

import { LoginComponent } from './login.component';
import { UserSelectors, UserActionTypes } from 'src/applicationStore';
import { eLogInResult, errors } from 'src/common';

describe('LoginComponent', () => {
  // tslint:disable-next-line: prefer-const
  let actions: Observable<any>;
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;
  let mockStore: MockStore;
  let validationMessageElement: DebugElement;
  const getValidationMessage = (): string => validationMessageElement.nativeElement.textContent.trim();

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      providers: [
        provideMockStore({
          selectors: [
            { selector: UserSelectors.GetLogInResult, value: eLogInResult.Unset },
          ],
        })
      ],
      declarations: [LoginComponent]
    })
      .compileComponents();
    mockStore = TestBed.inject(MockStore);
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    validationMessageElement = fixture.debugElement.query(By.css('#validationMessage'));
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should not display any validation message', () => expect(getValidationMessage()).toBe(''));

  it('should display message when no username has been entered', () => {
    component.login();
    fixture.detectChanges();
    expect(getValidationMessage()).toBe(errors.noUserName);
  });

  it('should display message when no password has been entered', () => {
    component.model.UserName = 'Test';
    component.login();
    fixture.detectChanges();
    expect(getValidationMessage()).toBe(errors.noPassword);
  });

  it('should dispatch Login action if username and password has been entered', (done) => {
    mockStore.scannedActions$.pipe(ofType(UserActionTypes.logIn)).subscribe(() => {
      done();
    });
    component.model.UserName = 'Test';
    component.model.Password = 'Test123';
    component.login();
    fixture.detectChanges();
  });

  it('should display message when login result returns eLogInResult.NullUserName', () => {
    mockStore.overrideSelector(UserSelectors.GetLogInResult, eLogInResult.NullUserName);
    mockStore.refreshState();
    fixture.detectChanges();
    console.log(getValidationMessage());
    expect(getValidationMessage()).toBe(errors.noUserName);
  });

  it('should display message when login result returns eLogInResult.NullPassword', () => {
    mockStore.overrideSelector(UserSelectors.GetLogInResult, eLogInResult.NullPassword);
    mockStore.refreshState();
    fixture.detectChanges();
    expect(getValidationMessage()).toBe(errors.noPassword);
  });

  it('should display message when login result returns eLogInResult.InvalidLogIn', () => {
    mockStore.overrideSelector(UserSelectors.GetLogInResult, eLogInResult.InvalidLogIn);
    mockStore.refreshState();
    fixture.detectChanges();
    expect(getValidationMessage()).toBe(errors.loginFailed);
  });

  it('should display message when login result returns eLogInResult.AlreadyLoggedIn', () => {
    mockStore.overrideSelector(UserSelectors.GetLogInResult, eLogInResult.AlreadyLoggedIn);
    mockStore.refreshState();
    fixture.detectChanges();
    expect(getValidationMessage()).toBe(errors.alreadyLoggedIn);
  });

});
