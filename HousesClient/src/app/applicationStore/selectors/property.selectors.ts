import { createFeatureSelector, createSelector } from '@ngrx/store';
import * as fromProperty from '../reducers/property.reducer';

export const GetPropertyState = createFeatureSelector<fromProperty.PropertyState>('property');
export const GetPropertyLoaded = createSelector(GetPropertyState, fromProperty.GetPropertyLoaded);
export const GetPropertyLoading = createSelector(GetPropertyState, fromProperty.GetPropertyLoading);
