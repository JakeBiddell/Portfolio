// import { Injectable } from '@angular/core';
// import { Actions, Effect, ofType } from '@ngrx/effects';
// import { RestService } from '../../rest.service';
// import { ePropertyThreadActionType } from 'src/app/common/Enums/ePropertyThreadActionType.enum';
// import { switchMap, map, catchError } from 'rxjs/operators';
// import * as propertyThreadActions from '../actions/propertyThread.action';
// import { of } from 'rxjs';

// @Injectable()
// export class PropertyThreadEffects {
//     constructor(private actions$: Actions, private rest: RestService) { }

//     @Effect()
//     loadPropertyThread$ = this.actions$.pipe(
//         ofType(ePropertyThreadActionType.load),
//         switchMap(() => {
//             return this.rest.logIn
//         }).pipe(

//         ),
//         catchError(error => of(new propertyThreadActions.Failed(error)))
//     )
//         .pipe(switchMap(() => {
//             return this.rest.logIn()
//         }));
// }


