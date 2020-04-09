import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';

import { UserActions, ApplicationState, UserSelectors } from 'src/applicationStore';
import { errors, eRegisterResult, RegisterModel, NewRegisterModel } from 'src/common';

@Component({
  selector: 'app-account-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})

export class RegisterComponent implements OnInit {
  constructor(private store: Store<ApplicationState>) { }
  model: RegisterModel = NewRegisterModel();
  registerResult$: Observable<eRegisterResult>;
  validation = '';
  ngOnInit(): void {
    this.registerResult$ = this.store.select(UserSelectors.GetRegisterResult);
    this.registerResult$.subscribe((result: eRegisterResult) => {
      switch (result) {
        case eRegisterResult.UserNameTaken:
          this.validation = errors.UserNameTaken(this.model.UserName);
          break;
        case eRegisterResult.Failed:
          this.validation = errors.somehingWentWrong;
          break;
        case eRegisterResult.PasswordNull:
          this.validation = errors.noPassword;
          break;
        case eRegisterResult.UserNameNull:
          this.validation = errors.noUserName;
          break;
        case eRegisterResult.PasswordTooShort:
        case eRegisterResult.NoNumeric:
        case eRegisterResult.NoSpecial:
        case eRegisterResult.NoUpper:
        case eRegisterResult.NoLower:
          this.validation = errors.passwordCriteria;
          break;
      }
    });
  }

  createUser() {
    this.validation = '';
    if (this.model.UserName === '') {
      this.validation = errors.noUserName;
    } else if (this.model.Password === '') {
      this.validation = errors.noPassword;
    } else if (this.model.UserName.length < 8) {
      this.validation = errors.userNameToShort;
    } else if (this.model.Password.length < 8) {
      this.validation = errors.passwordToShort;
    } else if (this.model.Password !== this.model.ConfirmPassword) {
      this.validation = errors.passwordDoesNotMatch;
    } else if (!this.model.Password.ContainsUpper()
      || !this.model.Password.ContainsLower()
      || !this.model.Password.ContainsNumber()
      || !this.model.Password.ContainsSpecial()) {
      this.validation = errors.passwordCriteria;
    } else {
      this.store.dispatch(new UserActions.Register(this.model));
    }
  }

}
