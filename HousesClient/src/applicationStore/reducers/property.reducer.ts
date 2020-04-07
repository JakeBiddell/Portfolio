import { Action } from '@ngrx/store';
import { PropertyActions } from '../actions';
import { PropertyActionTypes } from '../actionTypes';

export interface PropertyState {
    loading: boolean;
    loaded: boolean;
}


export const intialPropertyState: PropertyState = {
    loading: false,
    loaded: false
};

export function PropertyReducer(
    state: PropertyState = intialPropertyState,
    action: PropertyActions.PropertyAction
) {
    switch (action.type) {
        case PropertyActionTypes.Add:
            return {
                loading: true,
                loaded: false
            };
        case PropertyActionTypes.AddSuccess:
            return {
                loading: false,
                loaded: true
            };
        case PropertyActionTypes.AddFailed:
            return {
                loading: false,
                loaded: false
            };
    }
    return state;
}

export const GetPropertyLoading = (state: PropertyState) => state.loading;
export const GetPropertyLoaded = (state: PropertyState) => state.loaded;
