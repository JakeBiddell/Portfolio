import { User, eRegisterResult, eLogInResult, RegisterModel, LoginModel } from '../../common';
import { Action } from '@ngrx/store';
import { UserActionTypes } from '../actionTypes';
import { RestService } from '../../app/rest.service';
import { Observable } from 'rxjs/internal/Observable';

export class UserActionParent implements Action {
    type: UserActionTypes;
    payload: any;
}

export class LogIn implements Action {
    constructor(public payload: LoginModel) { }
    readonly type = UserActionTypes.logIn;
}
export class LogInSuccess implements Action {
    readonly type = UserActionTypes.logInSuccess;
}
export class LogInFailed implements Action {
    readonly type = UserActionTypes.logInFailed;
    constructor(public payload: eLogInResult) { }
}
export class Register implements Action {
    readonly type = UserActionTypes.register;
    constructor(public payload: RegisterModel) { }
}
export class RegisterSuccess implements Action {
    readonly type = UserActionTypes.registerSuccess;
}
export class RegisterFailed implements Action {
    readonly type = UserActionTypes.registerFailed;
    constructor(public payload: eRegisterResult) { }
}
export class UpdateUser implements Action {
    readonly type = UserActionTypes.updateUser;
    constructor(public user: User) { }
}
export class UpdateUserSuccess implements Action {
    readonly type = UserActionTypes.updateUserSuccess;
}
export class UpdateUserFailed implements Action {
    readonly type = UserActionTypes.updateUserFailed;
    constructor(public payload: any) { }
}
export class GetUser implements Action {
    readonly type = UserActionTypes.getUser;
}
export class GetUserSuccess implements Action {
    readonly type = UserActionTypes.getUserSuccess;
    constructor(public payload: User) { }
}
export class GetUserFailed implements Action {
    readonly type = UserActionTypes.getUserFailed;
}
