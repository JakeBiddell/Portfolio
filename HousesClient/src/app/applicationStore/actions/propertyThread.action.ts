import { Action } from '@ngrx/store';
import { ePropertyThreadActionType } from 'src/app/common/Enums/ePropertyThreadActionType.enum';
import { Property } from 'src/app/common';

export class ParentAction implements Action {
    type: any;
    payload?: any;
}

export class Load implements ParentAction {
    readonly type = ePropertyThreadActionType.load;
}

export class Success implements ParentAction {
    readonly type = ePropertyThreadActionType.Success;
    constructor(public properties: Property) { }
}

export class Failed implements ParentAction {
    readonly type = ePropertyThreadActionType.failed;
    constructor(public error: string) { }
}

export class LoadMore implements ParentAction {
    readonly type = ePropertyThreadActionType.loadMore;
}
