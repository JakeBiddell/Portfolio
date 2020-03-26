import { Component, OnInit } from '@angular/core';
import { Actions, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { UserActions, ApplicationState } from '../../applicationStore';
import { errors, eUserActionTypes, eRegisterResult, RegisterModel, NewRegisterModel } from '../../common';
import '../../common/Extensions/stringExtend';

@Component({
  selector: 'app-account-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})

export class RegisterComponent implements OnInit {
  constructor(private actions$: Actions, private store: Store<ApplicationState>) { }
  model: RegisterModel = NewRegisterModel();
  validation = '';
  JSON2: JSON = JSON;
  ngOnInit(): void {
    this.actions$.pipe(ofType(eUserActionTypes.registerFailed))
      .subscribe((action: UserActions.RegisterFailed) => {
        switch (action.payload) {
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
    console.log(this.model);
    this.validation = '';
    if (this.model.UserName.length < 8) {
      this.validation = errors.userNameToShort;
    } else if (this.model.Password !== this.model.ConfirmPassword) {
      this.validation = errors.passwordDoesNotMatch;
    } else if (this.model.ConfirmPassword.length < 8) {
      this.validation = errors.passwordToShort;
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
