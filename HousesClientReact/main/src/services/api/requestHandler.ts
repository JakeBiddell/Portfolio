import axios from 'axios'
import { Observable } from 'rxjs';

export class RequestHandler {

    private baseURL = 'https://localhost:44399/api/';

    private getToken = () => {
        const x = window.localStorage.getItem('accesstoken');
        console.log(x);
        return localStorage.getItem('accesstoken') || '';
    }

    private setToken = (token: string) => localStorage.setItem('accesstoken', token);

    private createHeaders = (headers) => ({
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers':
            'Origin, X-Requested-With, Content-Type, Accept',
        'accesstoken': this.getToken(),
        ...headers
    });

    private readHeaders(headers: any) {
        if (headers['accesstoken']) {
            this.setToken(headers['accesstoken']);
        }
    }

    public post<T>(url: string, data: any, headers = {}) {
        return new Observable<T>(subscriber => {
            axios.post(
                this.baseURL + url,
                data,
                { headers: this.createHeaders(headers) }
            ).then(
                success => {
                    this.readHeaders(success.headers);
                    subscriber.next(success.data ? success.data : "");
                    subscriber.complete();
                },
                error => {
                    subscriber.error(error)
                }
            );
        })
    }

    public get<T>(url: string, data?: any, headers = {}) {
        return new Observable<T>(subscriber => {
            axios.get(
                this.baseURL + url,
                { headers: this.createHeaders(headers) }
            ).then(
                success => {
                    this.readHeaders(success.headers);
                    subscriber.next(success.data);
                    subscriber.complete();
                },
                error => subscriber.error(error)
            );
        })
    }
}