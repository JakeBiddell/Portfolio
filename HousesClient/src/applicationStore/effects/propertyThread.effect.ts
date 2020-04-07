import { Injectable } from '@angular/core';
import { Actions, Effect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { switchMap, map, catchError } from 'rxjs/operators';
import { PropertyThreadActions } from '../actions';
import { PropertyThreadActionTypes } from '../actionTypes/PropertyThread.actionTypes';
import { RestService } from '../../app/rest.service';

@Injectable()
export class PropertyThreadEffects {
    constructor(private actions$: Actions, private rest: RestService) { }

    @Effect()
    GetThreadEffect$ = this.actions$.pipe(
        ofType(PropertyThreadActionTypes.load),
        switchMap((action: PropertyThreadActions.Load) =>
            this.rest.getPropertyThread().pipe(
                map(properties => new PropertyThreadActions.Success(properties)),
                catchError(error => of(new PropertyThreadActions.Failed(error.error)))
            )
        )
    );

}
