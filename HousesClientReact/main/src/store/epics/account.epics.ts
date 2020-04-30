import { ofType, combineEpics } from 'redux-observable';
import { switchMap, map, catchError, tap, flatMap } from 'rxjs/operators';
import { Observable, of } from 'rxjs';

import { AccountActionTypes } from '../actiontypes'
import { AccountActions } from '../actions';
import { AccountAPI } from '../../services';

const api = new AccountAPI();

export const LogInEpic = (action$: any, store: any) => action$.pipe(
    ofType(AccountActionTypes.logIn),
    switchMap((action: AccountActions.AccountAction): Observable<any> =>
        api.logIn(action.payload).pipe(
            flatMap(user => [AccountActions.LogInSuccess(), AccountActions.GetUser()]),
            catchError(error => {
                console.log(error);
                return of(AccountActions.LogInFailed(error.error))
            })
        )
    )
);

export const GetUserEpic = (action$: any, store: any) => action$.pipe(
    ofType(AccountActionTypes.getUser),
    switchMap((action: AccountActions.AccountAction): Observable<any> =>
        api.myDetails().pipe(
            map(user => AccountActions.GetUserSuccess(user)),
            catchError(error => of(AccountActions.GetUserFailed()))
        )
    )
)

export const RegisterEpic = (action$: any, store: any) => action$.pipe(
    ofType(AccountActionTypes.register),
    switchMap((action: AccountActions.AccountAction): Observable<any> =>
        api.logIn(action.payload).pipe(
            map(user => AccountActions.RegisterSuccess()),
            catchError(error => of(AccountActions.RegisterFailed()))
        )
    )
)

export const AccountEpics = combineEpics(
    LogInEpic,
    GetUserEpic,
    RegisterEpic
);