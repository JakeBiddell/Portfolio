import { PropertyThreadActions } from '../actions';
import { PropertyThreadActionTypes } from '../actionTypes';
import { PropertyViewModel } from '../../common';

export interface PropertyThreadState {
    entities: PropertyViewModel[];
    loading: boolean;
    loaded: boolean;
}

export const intialState: PropertyThreadState = {
    entities: [],
    loaded: false,
    loading: false,
};

// const arrayToObject = (array: Property[], orignal: { [id: string]: Property }) => {
//     const properties: Property[] = array;
//     return properties.reduce(
//         (pEntities: { [id: string]: Property }, property: Property) => ({
//             ...pEntities,
//             [property.id]: property
//         }),
//         orignal
//     );
// };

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
                entities: action.payload,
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
                entities: action.payload,
                loading: false,
                loaded: false,
            };
        default: return state;
    }
}

export const GetPropertyThreadEntities = (state: PropertyThreadState) => state.entities;
export const GetPropertyThreadLoading = (state: PropertyThreadState) => state.loading;
export const GetPropertyThreadLoaded = (state: PropertyThreadState) => state.loaded;
