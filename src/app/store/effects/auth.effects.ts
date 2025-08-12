import {inject, Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import * as AuthActions from '../actions/auth.actions';
import {catchError, exhaustMap, map, of, tap} from 'rxjs';
import {TokenResponse} from '../../models/token-response';
import {AuthService} from '../../services/auth.service';
import {Router} from '@angular/router';

@Injectable()
export class AuthEffects {

    private actions$ = inject(Actions);
    private authService = inject(AuthService);
    private router = inject(Router);

    login$ = createEffect(() =>
        this.actions$.pipe(
            ofType(AuthActions.login),
            exhaustMap(({username, password}) =>
                this.authService.login(username, password).pipe(
                    map((response: TokenResponse) => AuthActions.loginSuccess({
                        token: response.access_token,
                        refresh_token: response.refresh_token
                    })),
                    catchError(error => of(AuthActions.loginFailure({error})))
                )
            )
        )
    );

    loginSuccess$ = createEffect(
        () =>
            this.actions$.pipe(
                ofType(AuthActions.loginSuccess),
                tap(({token, refresh_token}) => {
                    localStorage.setItem('access_token', token);
                    localStorage.setItem('refresh_token', refresh_token);
                }),
                tap(() => this.router.navigate(['/']))
            ),
        {dispatch: false}
    );

    constructor() {
    }
}
