import {createSelector, createFeatureSelector} from '@ngrx/store';
import * as fromUserReducer from '../reducers/user.reducer';

export const GetUserState = createFeatureSelector<fromUserReducer.UserState>('user');
export const GetUser = createSelector(GetUserState, fromUserReducer.GetUser);
export const GetUserLoading = createSelector(GetUserState, fromUserReducer.GetUserLoading);
export const GetUserLoggedIn = createSelector(GetUserState, fromUserReducer.GetUserLoggedIn);
export const GetLogInResult = createSelector(GetUserState, fromUserReducer.GetLogInResult);
export const GetRegisterResult = createSelector(GetUserState, fromUserReducer.GetRegisterResult);
