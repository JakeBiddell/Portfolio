import * as AppActions from '../actions';
import { ePropertyThreadActionType } from 'src/app/common/Enums/ePropertyThreadActionType.enum';
import { Property } from 'src/app/common/Models/Property';

export interface PropertyThreadState {
    entities: { [id: string]: Property };
    loading: boolean;
    loaded: boolean;
}

export const intialState: PropertyThreadState = {
    entities: {},
    loaded: false,
    loading: false,
};

const arrayToObject = (array: Property[], orignal: { [id: string]: Property }) => {
    const properties: Property[] = array;
    return properties.reduce(
        (pEntities: { [id: string]: Property }, property: Property) => ({
            ...pEntities,
            [property.id]: property
        }),
        orignal
    );
};

export function PropertyThreadReducer(
    state: PropertyThreadState = intialState,
    action: AppActions.PropertyThreadActions.ParentAction): PropertyThreadState {
    switch (action.type) {
        case ePropertyThreadActionType.load:
            return {
                ...state,
                loading: true,
            };
        case ePropertyThreadActionType.Success:
            return {
                ...state,
                entities: arrayToObject(action.payload, {}),
                loading: false,
                loaded: true,
            };
        case ePropertyThreadActionType.failed:
            return {
                ...state,
                loading: false,
                loaded: false,
            };
        case ePropertyThreadActionType.loadMore:
            return {
                ...state,
                loading: false,
                loaded: false,
            };
        case ePropertyThreadActionType.loadMoreSuccess:
            return {
                ...state,
                entities: arrayToObject(action.payload, state.entities),
                loading: false,
                loaded: false,
            };
        default: return state;
    }
}

export const GetPropertyThreadEntities = (state: PropertyThreadState) => state.entities;
export const GetPropertyThreadLoading = (state: PropertyThreadState) => state.loading;
export const GetPropertyThreadLoaded = (state: PropertyThreadState) => state.loaded;
