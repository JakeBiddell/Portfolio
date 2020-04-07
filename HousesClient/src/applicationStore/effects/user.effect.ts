import { Injectable } from '@angular/core';
import { Effect, Actions, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { switchMap, map, catchError, tap } from 'rxjs/operators';
import { RestService } from '../../app/rest.service';
import { UserActionTypes } from '../actionTypes';
import * as UserActions from '../actions/user.actions';
import { ApplicationState } from '../reducers';
import { Store } from '@ngrx/store';

@Injectable()
export class UserEffects {
  @Effect()
  logInAction$ = this.actions$.pipe(
    ofType(UserActionTypes.logIn),
    switchMap((action: UserActions.LogIn) =>
      this.rest.logIn(action.payload).pipe(
        tap(() => this.store.dispatch(new UserActions.GetUser())),
        map(user => new UserActions.LogInSuccess()),
        catchError(error => of(new UserActions.LogInFailed(error.error)))
      )
    )
  );

  @Effect()
  registerAction = this.actions$.pipe(
    ofType(UserActionTypes.register),
    switchMap((action: UserActions.Register) =>
      this.rest.register(action.payload).pipe(
        map(() => [
          new UserActions.RegisterSuccess()
        ]),
        catchError(error => of(new UserActions.RegisterFailed(error.error)))
      )
    )
  );

  @Effect()
  getUserAction = this.actions$.pipe(
    ofType(UserActionTypes.getUser),
    switchMap((action: UserActions.GetUser) =>
      this.rest.myDetails().pipe(
        map(user => new UserActions.GetUserSuccess(user)),
        catchError(error => of(new UserActions.RegisterFailed(error.error)))
      )
    )
  );
  constructor(private actions$: Actions, private rest: RestService, private store: Store<ApplicationState>) { }
}
