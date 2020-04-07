import { Action } from '@ngrx/store';
import { PropertyActionTypes } from '../actionTypes';
import { AddPropertyModel } from '../../common';

export class PropertyAction implements Action {
    type: PropertyActionTypes;
    payload?: any;
}

export class AddProperty implements PropertyAction {
    constructor(public payload: AddPropertyModel, public images: File[]) { }
    readonly type = PropertyActionTypes.Add;
}

export class AddPropertySuccess implements PropertyAction {
    readonly type = PropertyActionTypes.AddSuccess;
}

export class AddPropertyFailed implements PropertyAction {
    readonly type = PropertyActionTypes.AddFailed;
}
