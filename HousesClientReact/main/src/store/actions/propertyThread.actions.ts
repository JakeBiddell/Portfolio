import { PropertyThreadActionTypes } from '../actiontypes';
import { Property } from '../../common';

export interface PropertyThreadAction{
    type: PropertyThreadActionTypes;
    payload?: any;
};

export const Load = () =>({
    type: PropertyThreadActionTypes.load
});

export const Success = (payload: Property) =>({
    type: PropertyThreadActionTypes.Success,
    payload
});

export const Failed = (error: string) =>( {
    type: PropertyThreadActionTypes.failed,
    payload:error
});

export const LoadMore = () =>({
    type: PropertyThreadActionTypes.loadMore
});
