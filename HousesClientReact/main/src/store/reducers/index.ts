import { combineReducers } from 'redux';
import { AccountReducer } from './account.reducer';
import { PropertyThreadReducer } from './propertyThread.reducer';

export * from './account.reducer';

export const ApplicationReducer = combineReducers({
    account: AccountReducer,
    propertyThread: PropertyThreadReducer,
});

export type ApplicationState = ReturnType<typeof ApplicationReducer>