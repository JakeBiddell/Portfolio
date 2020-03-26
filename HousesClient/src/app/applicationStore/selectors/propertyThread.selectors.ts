import {createSelector, createFeatureSelector} from '@ngrx/store';
import * as fromPropertyThreadReducer from '../reducers/propertyThread.reducer';

export const GetPropertyThreadState = createFeatureSelector<fromPropertyThreadReducer.PropertyThreadState>('propertyThread');
export const GetPropertyThreadEntities = createSelector(GetPropertyThreadState, fromPropertyThreadReducer.GetPropertyThreadEntities);
export const GetPropertyThreadLoading = createSelector(GetPropertyThreadState, fromPropertyThreadReducer.GetPropertyThreadLoading);
export const GetPropertyThreadLoaded = createSelector(GetPropertyThreadState, fromPropertyThreadReducer.GetPropertyThreadLoaded);
