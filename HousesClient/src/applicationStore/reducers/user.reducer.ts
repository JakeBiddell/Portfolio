import { User, eLogInResult } from '../../common';
import { UserActionParent } from '../actions/user.actions';
import { UserActionTypes } from '../actionTypes';

export interface UserState {
  data: User;
  logInResult: eLogInResult;
  isLoggedIn: boolean;
  loading: boolean;
}

export const intialState: UserState = {
  data: null,
  isLoggedIn: false,
  loading: false,
  logInResult: eLogInResult.Unset,
};

export function UserReducer(
  state = intialState,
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
        loading: true
      };
    case UserActionTypes.registerFailed:
      return {
        ...state,
        isLoggedIn: false,
        loading: false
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

export const GetUser = (state: UserState) => state.data;
export const GetUserLoggedIn = (state: UserState) => state.isLoggedIn;
export const GetUserLoading = (state: UserState) => state.loading;
export const GetLogInResult = (state: UserState) => state.logInResult;
