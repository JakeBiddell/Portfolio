import { User, eRegisterResult, eLogInResult, RegisterModel, LoginModel } from '../../common';
import { AccountActionTypes } from '../actionTypes';
import { Observable } from 'rxjs/internal/Observable';

export class UserAction {
    type: AccountActionTypes;
    payload?: any;
}

export class LogIn implements UserAction {
    constructor(public payload: LoginModel) { }
    readonly type = AccountActionTypes.logIn;
}
export class LogInSuccess implements UserAction {
    readonly type = AccountActionTypes.logInSuccess;
}
export class LogInFailed implements UserAction {
    readonly type = AccountActionTypes.logInFailed;
    constructor(public payload: eLogInResult) { }
}
export class Register implements UserAction {
    readonly type = AccountActionTypes.register;
    constructor(public payload: RegisterModel) { }
}
export class RegisterSuccess implements UserAction {
    readonly type = AccountActionTypes.registerSuccess;
}
export class RegisterFailed implements UserAction {
    readonly type = AccountActionTypes.registerFailed;
    constructor(public payload: eRegisterResult) { }
}
export class UpdateUser implements UserAction {
    readonly type = AccountActionTypes.updateUser;
    constructor(public user: User) { }
}
export class UpdateUserSuccess implements UserAction {
    readonly type = AccountActionTypes.updateUserSuccess;
}
export class UpdateUserFailed implements UserAction {
    readonly type = AccountActionTypes.updateUserFailed;
    constructor(public payload: any) { }
}
export class GetUser implements UserAction {
    readonly type = AccountActionTypes.getUser;
}
export class GetUserSuccess implements UserAction {
    readonly type = AccountActionTypes.getUserSuccess;
    constructor(public payload: User) { }
}
export class GetUserFailed implements UserAction {
    readonly type = AccountActionTypes.getUserFailed;
}
