import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaders, HttpParams} from '@angular/common/http';
import {Observable} from 'rxjs';
import {TokenResponse} from '../models/token-response';



@Injectable({
  providedIn: 'root'
})
export class AuthService {


    private tokenEndpoint = 'http://localhost:13080/realms/Spring%20Reactive%20Realm/protocol/openid-connect/token';
    private clientId = 'spring_reactive_api';

    constructor(private http: HttpClient) {}

    login(username: string, password: string): Observable<TokenResponse> {
        const body = new HttpParams()
            .set('grant_type', 'password')
            .set('client_id', this.clientId)
            .set('username', username)
            .set('password', password);

        return this.http.post<TokenResponse>(this.tokenEndpoint, body.toString(), {
            headers: new HttpHeaders({
                'Content-Type': 'application/x-www-form-urlencoded',
            }),
        });
    }
}
