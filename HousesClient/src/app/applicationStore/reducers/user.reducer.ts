import { User, eUserActionTypes } from '../../common';
import { UserActionParent } from '../actions/user.actions';

export interface UserState {
  data: User;
  isLoggedIn: boolean;
  loading: boolean;
}

export const intialState: UserState = {
  data: null,
  isLoggedIn: false,
  loading: false
};

export function UserReducer(
  state = intialState,
  action: UserActionParent
): UserState {
  switch (action.type) {
    case eUserActionTypes.logIn:
      return {
        ...state,
        isLoggedIn: false,
        loading: true
      };
    case eUserActionTypes.logInSuccess:
      return {
        ...state,
        isLoggedIn: false,
        loading: false
      };
    case eUserActionTypes.logInFailed:
      return {
        ...state,
        isLoggedIn: false,
        loading: false
      };
    case eUserActionTypes.register:
      return {
        ...state,
        isLoggedIn: false,
        loading: true
      };
    case eUserActionTypes.registerSuccess:
      return {
        ...state,
        isLoggedIn: false,
        loading: true
      };
    case eUserActionTypes.registerFailed:
      return {
        ...state,
        isLoggedIn: false,
        loading: false
      };
    case eUserActionTypes.updateUser:
    case eUserActionTypes.updateUserSuccess:
    case eUserActionTypes.updateUserFailed:
    case eUserActionTypes.getUser:
      return {
        ...state,
        isLoggedIn: false,
        loading: true
      };
    case eUserActionTypes.getUserSuccess:
      return {
        ...state,
        data: action.payload,
        isLoggedIn: true,
        loading: false
      };
    case eUserActionTypes.getUserFailed:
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
