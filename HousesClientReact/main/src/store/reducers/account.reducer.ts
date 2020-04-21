import { eLogInResult, eRegisterResult, User } from '../../common';

import { AccountActionTypes } from '../actiontypes';
import { } from '../actions'

interface AccountState {
    data: User;
    logInResult: eLogInResult;
    registerResult: eRegisterResult;
    isLoggedIn: boolean;
    loading: boolean;
}

const AccountInitialState: AccountState = {
    data: null,
    isLoggedIn: false,
    loading: false,
    logInResult: eLogInResult.Unset,
    registerResult: eRegisterResult.Unset,
}

export function UserReducer(
    state = AccountInitialState,
    action: UserActionParent
): UserState {
    switch (action.type) {
        case UserActionTypes.logIn:
            return {
                ...state,
                isLoggedIn: false,
                loading: true
            };
        case UserActionTypes.logInSuccess:
            return {
                ...state,
                isLoggedIn: true,
                loading: false,
                logInResult: eLogInResult.Success
            };
        case UserActionTypes.logInFailed:
            return {
                ...state,
                isLoggedIn: false,
                loading: false,
                logInResult: action.payload,
            };
        case UserActionTypes.register:
            return {
                ...state,
                isLoggedIn: false,
                loading: true
            };
        case UserActionTypes.registerSuccess:
            return {
                ...state,
                isLoggedIn: false,
                loading: true,
                registerResult: eRegisterResult.Unset,
            };
        case UserActionTypes.registerFailed:
            return {
                ...state,
                isLoggedIn: false,
                loading: false,
                registerResult: action.payload,
            };
        case UserActionTypes.updateUser:
        case UserActionTypes.updateUserSuccess:
        case UserActionTypes.updateUserFailed:
        case UserActionTypes.getUser:
            return {
                ...state,
                isLoggedIn: false,
                loading: true
            };
        case UserActionTypes.getUserSuccess:
            return {
                ...state,
                data: action.payload,
                isLoggedIn: true,
                loading: false
            };
        case UserActionTypes.getUserFailed:
            return {
                ...state,
                isLoggedIn: true,
                loading: false
            };
        default:
            return state;
    }
}