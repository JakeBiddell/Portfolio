import { createSelector } from 'reselect';

import * as fromAccount from '../reducers/account.reducer';
import { ApplicationState } from '../reducers';

export const GetAccountState = (state: ApplicationState) => state.account;
export const GetUser = createSelector(GetAccountState, fromAccount.GetUser);
export const GetUserLoading = createSelector(GetAccountState, fromAccount.GetUserLoading);
export const GetUserLoggedIn = createSelector(GetAccountState, fromAccount.GetUserLoggedIn);
export const GetLogInResult = createSelector(GetAccountState, fromAccount.GetLogInResult);
export const GetRegisterResult = createSelector(GetAccountState, fromAccount.GetRegisterResult);
 