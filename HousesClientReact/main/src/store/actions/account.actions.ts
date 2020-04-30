import { User, eRegisterResult, eLogInResult, RegisterModel, LoginModel } from '../../common';
import { AccountActionTypes } from '../actiontypes';

export interface AccountAction {
    type: AccountActionTypes;
    payload?: any;
}

export const LogIn = (payload: LoginModel): AccountAction => ({
    payload,
    type: AccountActionTypes.logIn
});

export const LogInSuccess = (): AccountAction => ({
    type: AccountActionTypes.logInSuccess,
});

export const LogInFailed = (payload: eLogInResult): AccountAction => ({
    type: AccountActionTypes.logInFailed,
    payload
});

export const Register = (payload: RegisterModel): AccountAction => ({
    type: AccountActionTypes.register,
    payload
});

export const RegisterSuccess = (): AccountAction => ({
    type: AccountActionTypes.registerSuccess,
});

export const RegisterFailed = (): AccountAction => ({
    type: AccountActionTypes.registerFailed,
    payload: eRegisterResult
});

export const UpdateUser = (payload: User): AccountAction => ({
    type: AccountActionTypes.updateUser,
    payload
});

export const UpdateUserSuccess = (): AccountAction => ({
    type: AccountActionTypes.updateUserSuccess,
});

export const UpdateUserFailed = (payload: any): AccountAction => ({
    type: AccountActionTypes.updateUserFailed,
    payload
});

export const GetUser = (): AccountAction => ({
    type: AccountActionTypes.getUser,
});

export const GetUserSuccess = (payload: User): AccountAction => ({
    type: AccountActionTypes.getUserSuccess,
    payload
});

export const GetUserFailed = (): AccountAction => ({
    type: AccountActionTypes.getUserFailed,
});