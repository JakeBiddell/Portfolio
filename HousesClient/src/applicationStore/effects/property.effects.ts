import { Injectable } from '@angular/core';
import { Effect, ofType, Actions } from '@ngrx/effects';
import { of } from 'rxjs';
import { catchError, map, switchMap } from 'rxjs/operators';
import { PropertyActions } from '../actions';
import { PropertyActionTypes } from '../actionTypes';
import { RestService } from '../../app/rest.service';

@Injectable()
export class PropertyEffects {
    constructor(private actions$: Actions, private rest: RestService) { }
    @Effect()
    logInAction$ = this.actions$.pipe(
        ofType(PropertyActionTypes.Add),
        switchMap((action: PropertyActions.AddProperty) =>
            this.rest.addProperty(action.payload, action.images).pipe(
                map(user => new PropertyActions.AddPropertySuccess()),
                catchError(error => of(new PropertyActions.AddPropertyFailed()))
            )
        ),
        catchError(error => of(new PropertyActions.AddPropertyFailed()))
    );
}
