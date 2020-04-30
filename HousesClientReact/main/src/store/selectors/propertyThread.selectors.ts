import { createSelector } from 'reselect';

import * as fromPropertyThreadReducer from '../reducers/propertyThread.reducer';
import { ApplicationState } from '../reducers';

export const GetPropertyThreadState = (state: ApplicationState) => state.propertyThread;
export const GetPropertyThreadEntities = createSelector(GetPropertyThreadState, fromPropertyThreadReducer.GetPropertyThreadEntities);
export const GetProperties = createSelector(GetPropertyThreadEntities, (entities) => Object.keys(entities).map(id => entities[id]));
export const GetPropertyThreadLoading = createSelector(GetPropertyThreadState, fromPropertyThreadReducer.GetPropertyThreadLoading);
export const GetPropertyThreadLoaded = createSelector(GetPropertyThreadState, fromPropertyThreadReducer.GetPropertyThreadLoaded);
