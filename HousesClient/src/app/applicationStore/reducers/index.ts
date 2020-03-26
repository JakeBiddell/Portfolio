import { ActionReducerMap, createFeatureSelector } from '@ngrx/store';
import * as fromUser from './user.reducer';
import * as fromPropertyThread from './propertyThread.reducer';

export interface ApplicationState {
    user: fromUser.UserState;
    propertyThread: fromPropertyThread.PropertyThreadState;
}

export const applicationReducerMap: ActionReducerMap<ApplicationState, any> = {
    user: fromUser.UserReducer,
    propertyThread: fromPropertyThread.PropertyThreadReducer,
};
