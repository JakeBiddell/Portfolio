import { Injectable } from '@angular/core';
import {
  HttpClient,
  HttpHeaders,
  HttpParams,
  HttpResponse
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { User, RegisterModel, LoginModel, AddPropertyModel } from './common';

const endpoint = 'https://localhost:44399/api/';

@Injectable({
  providedIn: 'root'
})
export class RestService {
  constructor(private http: HttpClient) { }

  private extractData(res: HttpResponse<any>): any {
    const body = res.body;
    if (res.headers) {
      window.localStorage.setItem('userToken', res.headers.get('AccessToken'));
    }
    return body || {};
  }

  private getHeaders(): HttpHeaders {
    const AccessToken: string = window.localStorage.getItem('userToken') || '';
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Headers':
        'Origin, X-Requested-With, Content-Type, Accept',
      AccessToken
    });
    return headers;
  }

  logIn(model: LoginModel): Observable<any> {
    return this.http
      .post(endpoint + `users/login`, model, {
        headers: this.getHeaders(),
        observe: 'response'
      })
      .pipe(map(this.extractData));
  }

  register(model: RegisterModel): Observable<User> {
    return this.http
      .post<User>(
        endpoint + `users/register`, model, {
        headers: this.getHeaders(),
        observe: 'response'
      })
      .pipe(map(this.extractData));
  }

  myDetails(): Observable<User> {
    return this.http
      .get<User>(endpoint + `users/MyDetails`, {
        headers: this.getHeaders(),
        observe: 'response'
      })
      .pipe(map(this.extractData));
  }

  addProperty(model: AddPropertyModel, images: File[]): Observable<any> {
    const data = new FormData();
    data.append('data', JSON.stringify(model));
    Array.from(images).map((file, index) => {
      return data.append('file' + index, file, file.name);
    });

    return this.http
      .post(endpoint + `Properties/Add`, data, {
        headers: this.getHeaders().delete('Content-Type'),
        observe: 'response'
      })
      .pipe(map(this.extractData));
  }

  getPropertyThread(): Observable<any> {
    return this.http
      .get<User>(endpoint + `Properties/GetThread`, {
        headers: this.getHeaders(),
        observe: 'response'
      })
      .pipe(map(this.extractData));
  }
}
