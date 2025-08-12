import {AppState} from '../app-state';
import {createSelector} from '@ngrx/store';


export const selectUI = (state: AppState) => state.ui;
export const selectSidebarOpen = createSelector(selectUI, s => s.sidebarOpen);

export const selectRouter = (state: AppState) => state.router;
export const selectLoginDialogOpen = createSelector(
    selectRouter,
    router => router.root.children.some(
        c => c.outlet === 'loginDialog' && c.routeConfig?.path === 'login'
    )
);
