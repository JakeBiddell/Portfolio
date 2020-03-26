import { Component, OnInit } from '@angular/core';
import { LoginModel, eUserActionTypes, errors, eLogInResult } from '../../common';
import { ApplicationState, UserActions } from '../../applicationStore';
import { Actions, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  model: LoginModel = {
    UserName: '',
    Password: ''
  };
  validation = '';

  constructor(private actions$: Actions, private store: Store<ApplicationState>) { }

  ngOnInit(): void {
    this.actions$.pipe(ofType(eUserActionTypes.logInFailed))
      .subscribe((action: UserActions.LogInFailed) => {
        switch (action.payload) {
          case eLogInResult.NullUserName:
            this.validation = errors.noUserName;
            break;
          case eLogInResult.NullPassword:
            this.validation = errors.noPassword;
            break;
          case eLogInResult.InvalidLogIn:
            this.validation = errors.loginFailed;
            break;
          case eLogInResult.AlreadyLoggedIn:
            this.validation = errors.alreadyLoggedIn;
            break;
        }
      });
  }

  login(): void {
    this.validation = '';
    if (this.model.UserName === '') {
      this.validation = errors.noUserName;
    } else if (this.model.Password === '') {
      this.validation = errors.noPassword;
    } else {
      this.store.dispatch(new UserActions.LogIn(this.model));
    }
  }
}
