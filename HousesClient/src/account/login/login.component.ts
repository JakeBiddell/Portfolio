import { Component, OnInit } from '@angular/core';
import { LoginModel, errors, eLogInResult } from '../../common';
import { ApplicationState, UserActions, UserActionTypes, UserSelectors } from '../../applicationStore';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';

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
  loginResult$: Observable<eLogInResult>;
  constructor(private store: Store<ApplicationState>) { }

  ngOnInit(): void {
    this.loginResult$ = this.store.select(UserSelectors.GetLogInResult);
    this.loginResult$.subscribe((result: eLogInResult) => {
        switch (result) {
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
