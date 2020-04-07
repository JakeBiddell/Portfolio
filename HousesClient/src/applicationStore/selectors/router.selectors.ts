import { createFeatureSelector } from '@ngrx/store';
import { RouterReducerState } from '@ngrx/router-store';
import { RouterStateURL } from '../reducers/router.reducer';

export const GetRouterState = createFeatureSelector<RouterReducerState<RouterStateURL>>('routerReducer');
