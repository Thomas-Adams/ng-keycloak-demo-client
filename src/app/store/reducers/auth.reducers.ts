import * as AuthActions from '../actions/auth.actions';

import {createReducer, on} from '@ngrx/store';


export interface AuthState {
    loading: boolean;
    isLoggedIn: boolean;
    token: string;
    error: any;
    username: string;
}

export const initialState: AuthState = {
    loading: false,
    isLoggedIn: false,
    token: "",
    error: "",
    username: ""
};


export const authReducer = createReducer(
    initialState,
    on(AuthActions.login, (state, action: { username: string, password: string }) =>
        ({...state, loading: true, username: action.username, error: ""})),
    on(AuthActions.loginSuccess, (state, {token, refresh_token}) => ({
        ...state,
        token,
        refresh_token,
        isLoggedIn: true,
        loading: false,
        error: ""
    })),
    on(AuthActions.loginFailure, (state, {error}) => ({
        ...state,
        loading: false,
        isLoggedIn: false,
        token: "",
        refresh_token: "",
        error
    })),
    on(AuthActions.logout, (state) => ({
        ...state,
        isLoggedIn: false,
        token: "",
        refresh_token: "",
        loading: false,
        error: ""
    }))
);


