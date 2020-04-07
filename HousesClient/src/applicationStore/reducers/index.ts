import { ActionReducerMap } from '@ngrx/store';
import * as fromUser from './user.reducer';
import * as fromPropertyThread from './propertyThread.reducer';
import * as fromProperty from './property.reducer';
import * as  fromRouter from '@ngrx/router-store';
import { RouterStateURL } from './router.reducer';

export interface ApplicationState {
    user: fromUser.UserState;
    propertyThread: fromPropertyThread.PropertyThreadState;
    property: fromProperty.PropertyState;
    routerReducer: fromRouter.RouterReducerState<RouterStateURL>;
}

export const applicationReducerMap: ActionReducerMap<ApplicationState, any> = {
    user: fromUser.UserReducer,
    propertyThread: fromPropertyThread.PropertyThreadReducer,
    property: fromProperty.PropertyReducer,
    routerReducer: fromRouter.routerReducer
};
