import { User, eUserActionTypes, eRegisterResult, eLogInResult, RegisterModel, LoginModel } from '../../common';
import { Action } from '@ngrx/store';
import { RestService } from '../../rest.service';
import { Observable } from 'rxjs/internal/Observable';

export class UserActionParent implements Action {
    type: any;
    payload: any;
}

export class LogIn implements Action {
    constructor(public payload: LoginModel) { }
    readonly type = eUserActionTypes.logIn;
}
export class LogInSuccess implements Action {
    readonly type = eUserActionTypes.logInSuccess;
}
export class LogInFailed implements Action {
    readonly type = eUserActionTypes.logInFailed;
    constructor(public payload: eLogInResult) { }
}
export class Register implements Action {
    readonly type = eUserActionTypes.register;
    constructor(public payload: RegisterModel) { }
}
export class RegisterSuccess implements Action {
    readonly type = eUserActionTypes.registerSuccess;
}
export class RegisterFailed implements Action {
    readonly type = eUserActionTypes.registerFailed;
    constructor(public payload: eRegisterResult) { }
}
export class UpdateUser implements Action {
    readonly type = eUserActionTypes.updateUser;
    constructor(public user: User) { }
}
export class UpdateUserSuccess implements Action {
    readonly type = eUserActionTypes.updateUserSuccess;
}
export class UpdateUserFailed implements Action {
    readonly type = eUserActionTypes.updateUserFailed;
    constructor(public payload: any) { }
}
export class GetUser implements Action {
    readonly type = eUserActionTypes.getUser;
}
export class GetUserSuccess implements Action {
    readonly type = eUserActionTypes.getUserSuccess;
    constructor(public payload: User) {}
}
export class GetUserFailed implements Action {
    readonly type = eUserActionTypes.getUserFailed;
}
