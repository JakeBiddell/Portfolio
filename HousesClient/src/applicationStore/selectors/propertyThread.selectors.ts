import { createSelector, createFeatureSelector } from '@ngrx/store';
import * as fromPropertyThreadReducer from '../reducers/propertyThread.reducer';
import { GetRouterState } from './router.selectors';

export const GetPropertyThreadState = createFeatureSelector<fromPropertyThreadReducer.PropertyThreadState>('propertyThread');
export const GetPropertyThreadEntities = createSelector(GetPropertyThreadState, fromPropertyThreadReducer.GetPropertyThreadEntities);
export const GetProperties = createSelector(GetPropertyThreadEntities, (entities) => Object.keys(entities).map(id => entities[id]));
export const GetPropertyThreadLoading = createSelector(GetPropertyThreadState, fromPropertyThreadReducer.GetPropertyThreadLoading);
export const GetPropertyThreadLoaded = createSelector(GetPropertyThreadState, fromPropertyThreadReducer.GetPropertyThreadLoaded);
export const GetSelectedProperty =
    createSelector(
        GetPropertyThreadEntities,
        GetRouterState,
        (entities, router) => {
            return router.state && entities[router.state.params.propertyId]
        });
