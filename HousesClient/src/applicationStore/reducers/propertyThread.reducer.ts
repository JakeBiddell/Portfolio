import { PropertyThreadActions } from '../actions';
import { PropertyThreadActionTypes } from '../actionTypes';
import { PropertyViewModel } from '../../common';

export interface PropertyThreadState {
    entities: { [ID: string]: PropertyViewModel };
    loading: boolean;
    loaded: boolean;
}

export const intialState: PropertyThreadState = {
    entities: {},
    loaded: false,
    loading: false,
};

const arrayToObject = (array: PropertyViewModel[], orignal: { [id: string]: PropertyViewModel }) => {
    const properties: PropertyViewModel[] = array;
    return properties.reduce(
        (pEntities: { [id: string]: PropertyViewModel }, property: PropertyViewModel) => ({
            ...pEntities,
            [property.ID]: property
        }),
        orignal
    );
};

export function PropertyThreadReducer(
    state: PropertyThreadState = intialState,
    action: PropertyThreadActions.PropertyThreadAction): PropertyThreadState {
    switch (action.type) {
        case PropertyThreadActionTypes.load:
            return {
                ...state,
                loading: true,
                loaded: false
            };
        case PropertyThreadActionTypes.Success:
            return {
                ...state,
                entities: arrayToObject(action.payload, {}),
                loading: false,
                loaded: true,
            };
        case PropertyThreadActionTypes.failed:
            return {
                ...state,
                loading: false,
                loaded: false,
            };
        case PropertyThreadActionTypes.loadMore:
            return {
                ...state,
                loading: false,
                loaded: false,
            };
        case PropertyThreadActionTypes.loadMoreSuccess:
            return {
                ...state,
                entities: arrayToObject(action.payload, {...state.entities}),
                loading: false,
                loaded: false,
            };
        default: return state;
    }
}

export const GetPropertyThreadEntities = (state: PropertyThreadState) => state.entities;
export const GetPropertyThreadLoading = (state: PropertyThreadState) => state.loading;
export const GetPropertyThreadLoaded = (state: PropertyThreadState) => state.loaded;
