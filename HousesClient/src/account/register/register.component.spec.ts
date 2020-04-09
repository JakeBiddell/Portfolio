import { DebugElement } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { ofType } from '@ngrx/effects';
import { provideMockStore, MockStore } from '@ngrx/store/testing';

import { RegisterComponent } from './register.component';
import { UserSelectors, UserActionTypes } from 'src/applicationStore';
import { eRegisterResult, errors } from 'src/common';

describe('RegisterComponent', () => {
  let component: RegisterComponent;
  let fixture: ComponentFixture<RegisterComponent>;
  let mockStore: MockStore;
  let validationMessageElement: DebugElement;
  const getValidationMessage = (): string => validationMessageElement.nativeElement.textContent.trim();

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [RegisterComponent],
      providers: [
        provideMockStore({
          selectors: [
            { selector: UserSelectors.GetRegisterResult, value: eRegisterResult.Unset },
          ],
        })
      ],
    })
      .compileComponents();
    mockStore = TestBed.inject(MockStore);
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RegisterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    validationMessageElement = fixture.debugElement.query(By.css('#validationMessage'));
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should not display any validation message', () => expect(getValidationMessage()).toBe(''));

  it('should display message when no username has been entered', () => {
    component.createUser();
    fixture.detectChanges();
    expect(getValidationMessage()).toBe(errors.noUserName);
  });

  it('should display message when no password has been entered', () => {
    component.model = {
      ...component.model,
      UserName: 'Test',
    };
    component.createUser();
    fixture.detectChanges();
    expect(getValidationMessage()).toBe(errors.noPassword);
  });

  it('should display message when username is less than 8 characters', () => {
    component.model = {
      ...component.model,
      UserName: 'Test',
      Password: 'Test123',
    };
    component.createUser();
    fixture.detectChanges();
    expect(getValidationMessage()).toBe(errors.userNameToShort);
  });

  it('should display message when password is less than 8 characters', () => {
    component.model = {
      ...component.model,
      UserName: 'TestUsername',
      Password: 'Test123',
    };
    component.createUser();
    fixture.detectChanges();
    expect(getValidationMessage()).toBe(errors.passwordToShort);
  });

  it('should display message when password does not match confirmpassword', () => {
    component.model = {
      ...component.model,
      UserName: 'TestUsername',
      Password: 'TestPassword',
      ConfirmPassword: 'Test123456',
    };
    component.createUser();
    fixture.detectChanges();
    expect(getValidationMessage()).toBe(errors.passwordDoesNotMatch);
  });

  it('should display message when password does not contain any uppercase characters', () => {
    component.model = {
      ...component.model,
      UserName: 'TestUsername',
      Password: 'TestPassword',
      ConfirmPassword: 'TestPassword',
    };
    component.createUser();
    fixture.detectChanges();
    expect(getValidationMessage()).toBe(errors.passwordCriteria);
  });

  it('should display message when password does not contain any lowercase characters', () => {
    component.model = {
      ...component.model,
      UserName: 'TestUsername',
      Password: 'TESTPASSWORD',
      ConfirmPassword: 'TESTPASSWORD',
    };
    component.createUser();
    fixture.detectChanges();
    expect(getValidationMessage()).toBe(errors.passwordCriteria);
  });

  it('should display message when password does not contain any numbers', () => {
    component.model = {
      ...component.model,
      UserName: 'TestUsername',
      Password: 'TESTpassword',
      ConfirmPassword: 'TESTpassword',
    };
    component.createUser();
    fixture.detectChanges();
    expect(getValidationMessage()).toBe(errors.passwordCriteria);
  });

  it('should display message when password does not contain any special characters', () => {
    component.model = {
      ...component.model,
      UserName: 'TestUsername',
      Password: 'TESTpassword1',
      ConfirmPassword: 'TESTpassword1',
    };
    component.createUser();
    fixture.detectChanges();
    expect(getValidationMessage()).toBe(errors.passwordCriteria);
  });

  it('should dispatch register action if criteria met', (done) => {
    mockStore.scannedActions$.pipe(ofType(UserActionTypes.register)).subscribe(() => {
      done();
    });
    component.model = {
      ...component.model,
      UserName: 'TestUsername',
      Password: 'TESTpassword1$',
      ConfirmPassword: 'TESTpassword1$',
    };
    component.createUser();
    fixture.detectChanges();
  });

  it('should display message when register result returns eLogInResult.UserNameTaken', () => {
    mockStore.overrideSelector(UserSelectors.GetRegisterResult, eRegisterResult.UserNameTaken);
    mockStore.refreshState();
    fixture.detectChanges();
    console.log(getValidationMessage());
    expect(getValidationMessage()).toBe(errors.UserNameTaken(component.model.UserName));
  });


  it('should display message when register result returns eLogInResult.Failed', () => {
    mockStore.overrideSelector(UserSelectors.GetRegisterResult, eRegisterResult.Failed);
    mockStore.refreshState();
    fixture.detectChanges();
    console.log(getValidationMessage());
    expect(getValidationMessage()).toBe(errors.somehingWentWrong);
  });

  it('should display message when register result returns eLogInResult.PasswordNull', () => {
    mockStore.overrideSelector(UserSelectors.GetRegisterResult, eRegisterResult.PasswordNull);
    mockStore.refreshState();
    fixture.detectChanges();
    console.log(getValidationMessage());
    expect(getValidationMessage()).toBe(errors.noPassword);
  });

  it('should display message when register result returns eLogInResult.UserNameNull', () => {
    mockStore.overrideSelector(UserSelectors.GetRegisterResult, eRegisterResult.UserNameNull);
    mockStore.refreshState();
    fixture.detectChanges();
    console.log(getValidationMessage());
    expect(getValidationMessage()).toBe(errors.noUserName);
  });

  it('should display message when register result returns eLogInResult.PasswordTooShort', () => {
    mockStore.overrideSelector(UserSelectors.GetRegisterResult, eRegisterResult.PasswordTooShort);
    mockStore.refreshState();
    fixture.detectChanges();
    console.log(getValidationMessage());
    expect(getValidationMessage()).toBe(errors.passwordCriteria);
  });

  it('should display message when register result returns eLogInResult.NoNumeric', () => {
    mockStore.overrideSelector(UserSelectors.GetRegisterResult, eRegisterResult.NoNumeric);
    mockStore.refreshState();
    fixture.detectChanges();
    console.log(getValidationMessage());
    expect(getValidationMessage()).toBe(errors.passwordCriteria);
  });

  it('should display message when register result returns eLogInResult.NoSpecial', () => {
    mockStore.overrideSelector(UserSelectors.GetRegisterResult, eRegisterResult.NoSpecial);
    mockStore.refreshState();
    fixture.detectChanges();
    console.log(getValidationMessage());
    expect(getValidationMessage()).toBe(errors.passwordCriteria);
  });

  it('should display message when register result returns eLogInResult.NoUpper', () => {
    mockStore.overrideSelector(UserSelectors.GetRegisterResult, eRegisterResult.NoUpper);
    mockStore.refreshState();
    fixture.detectChanges();
    console.log(getValidationMessage());
    expect(getValidationMessage()).toBe(errors.passwordCriteria);
  });

  it('should display message when register result returns eLogInResult.NoLower', () => {
    mockStore.overrideSelector(UserSelectors.GetRegisterResult, eRegisterResult.NoLower);
    mockStore.refreshState();
    fixture.detectChanges();
    console.log(getValidationMessage());
    expect(getValidationMessage()).toBe(errors.passwordCriteria);
  });


});
