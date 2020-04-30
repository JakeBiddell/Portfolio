import { Observable } from 'rxjs';

import { RequestHandler } from './requestHandler';
import { LoginModel, RegisterModel, User } from '../../common';


export class AccountAPI {
    
    private api = new RequestHandler();

    public logIn = (model: LoginModel): Observable<any> => this.api.post(`users/login`, model);

   public register = (model:RegisterModel): Observable<User> => this.api.post('users/register', model);

    public myDetails = ():Observable<User> => this.api.get('users/MyDetails');


}