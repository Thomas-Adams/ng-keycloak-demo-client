import {AuthState} from '../reducers/auth.reducers';
import {AppState} from '../app-state';
import {createSelector} from '@ngrx/store';


export const selectAuth = (state: AppState) => state.auth;
export const selectToken = createSelector(selectAuth, s => s.token);
export const selectIsLoading = createSelector(selectAuth, s  => s.loading);
export const selectIsLoggedIn = createSelector(selectAuth, s  => s.isLoggedIn);
export const selectUsername = createSelector(selectAuth, s  => s.username);
export const selectLoginError = createSelector(selectAuth, s => s.error);
