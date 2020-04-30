import { eLogInResult, eRegisterResult, User } from '../../common';

import { AccountActionTypes } from '../actiontypes';
import { AccountActions } from '../actions';

export interface AccountState {
    data?: User;
    logInResult: eLogInResult;
    registerResult: eRegisterResult;
    isLoggedIn: boolean;
    loading: boolean;
}

export const AccountInitialState: AccountState = {
    isLoggedIn: false,
    loading: false,
    logInResult: eLogInResult.Unset,
    registerResult: eRegisterResult.Unset,
}

export function AccountReducer(
    state = AccountInitialState,
    action: AccountActions.AccountAction
): AccountState {
    switch (action.type) {
        case AccountActionTypes.logIn:
            return {
                ...state,
                isLoggedIn: false,
                loading: true
            };
        case AccountActionTypes.logInSuccess:
            return {
                ...state,
                isLoggedIn: true,
                loading: false,
                logInResult: eLogInResult.Success
            };
        case AccountActionTypes.logInFailed:
            return {
                ...state,
                isLoggedIn: false,
                loading: false,
                logInResult: action.payload,
            };
        case AccountActionTypes.register:
            return {
                ...state,
                isLoggedIn: false,
                loading: true
            };
        case AccountActionTypes.registerSuccess:
            return {
                ...state,
                isLoggedIn: false,
                loading: true,
                registerResult: eRegisterResult.Unset,
            };
        case AccountActionTypes.registerFailed:
            return {
                ...state,
                isLoggedIn: false,
                loading: false,
                registerResult: action.payload,
            };
        case AccountActionTypes.updateUser:
        case AccountActionTypes.updateUserSuccess:
        case AccountActionTypes.updateUserFailed:
        case AccountActionTypes.getUser:
            return {
                ...state,
                isLoggedIn: false,
                loading: true
            };
        case AccountActionTypes.getUserSuccess:
            return {
                ...state,
                data: action.payload,
                isLoggedIn: true,
                loading: false
            };
        case AccountActionTypes.getUserFailed:
            return {
                ...state,
                isLoggedIn: true,
                loading: false
            };
        default:
            return state;
    }
}

export const GetUser = (state: AccountState) => state.data;
export const GetUserLoggedIn = (state: AccountState) => state.isLoggedIn;
export const GetUserLoading = (state: AccountState) => state.loading;
export const GetLogInResult = (state: AccountState) => state.logInResult;
export const GetRegisterResult = (state: AccountState) => state.registerResult;
