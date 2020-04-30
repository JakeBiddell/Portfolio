import { ofType, combineEpics } from 'redux-observable';
import { switchMap, map, catchError } from 'rxjs/operators';
import { Observable, of } from 'rxjs';

import { PropertyThreadActionTypes } from '../actiontypes'
import { PropertyThreadActions } from '../actions';
import { PropertyAPI } from '../../services';
import { PropertyThreadAction } from '../actions/propertyThread.actions';

const api = new PropertyAPI();

export const GetPropertyThreadEpic = (action$: any, store: any) => action$.pipe(
    ofType(PropertyThreadActionTypes.load),
    switchMap((action: PropertyThreadAction): Observable<any> =>
        api.getPropertyThread().pipe(
            map(properties => PropertyThreadActions.Success(properties)),
            catchError(error => of(PropertyThreadActions.Failed(error.error)))
        )
    )
)

export const PropertyThreadEpics = combineEpics(
    GetPropertyThreadEpic
);