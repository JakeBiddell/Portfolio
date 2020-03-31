import { Action } from '@ngrx/store';
import { PropertyThreadActionTypes } from 'src/app/applicationStore/actionTypes/PropertyThread.actionTypes';
import { Property } from 'src/app/common';

export class PropertyThreadAction implements Action {
    type: PropertyThreadActionTypes;
    payload?: any;
}

export class Load implements PropertyThreadAction {
    readonly type = PropertyThreadActionTypes.load;
}

export class Success implements PropertyThreadAction {
    readonly type = PropertyThreadActionTypes.Success;
    constructor(public payload: Property) {}
}

export class Failed implements PropertyThreadAction {
    readonly type = PropertyThreadActionTypes.failed;
    constructor(public error: string) { }
}

export class LoadMore implements PropertyThreadAction {
    readonly type = PropertyThreadActionTypes.loadMore;
}
