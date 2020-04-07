import { RouterStateSerializer } from '@ngrx/router-store';
import { Params, RouterStateSnapshot, ActivatedRouteSnapshot } from '@angular/router';

export interface RouterStateURL {
    url: string;
    queryParams: Params;
    params: Params;
}


export class CustomSerializer implements RouterStateSerializer<RouterStateURL> {
    serialize(routerState: RouterStateSnapshot): RouterStateURL {
        const { url } = routerState;
        const { queryParams } = routerState.root;
        let state: ActivatedRouteSnapshot = routerState.root;
        while (state.firstChild) {
            state = state.firstChild;
        }
        const { params } = state;
        return { url, queryParams, params };
    }
}
