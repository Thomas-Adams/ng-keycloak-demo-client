import {
    ApplicationConfig, inject,
    provideExperimentalZonelessChangeDetection
} from '@angular/core';
import {provideRouter} from '@angular/router';

import {routes} from './app.routes';
import {HTTP_INTERCEPTORS, provideHttpClient} from '@angular/common/http';
import {AuthInterceptor} from './interceptors/auth.interceptor';
import {provideStore, Store} from '@ngrx/store';
import {authReducer} from './store/reducers/auth.reducers';
import {provideEffects} from '@ngrx/effects';
import {AuthEffects} from './store/effects/auth.effects';
import * as AuthActions from './store/actions/auth.actions';
import {uiReducer} from './store/reducers/ui.reducers';
import {provideRouterStore, routerReducer} from '@ngrx/router-store';

export function provideAuthInitializer() {
    return {
        provide: 'auth.init',
        useValue: () => {
            const store = inject(Store);
            const token = localStorage.getItem('access_token') ?? '';
            const refresh_token = localStorage.getItem('refresh_token') ?? '';
            if (token) {
                store.dispatch(AuthActions.loginSuccess({token, refresh_token}));
            }
        }
    };
}


export const appConfig: ApplicationConfig = {
    providers: [
        provideExperimentalZonelessChangeDetection(),
        provideRouter(routes),
        provideStore({auth: authReducer, ui: uiReducer, router: routerReducer}),
        {
            provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true
        },
        provideRouterStore(),
        provideEffects([AuthEffects]),
        provideHttpClient(),
        provideAuthInitializer()
    ],
};
