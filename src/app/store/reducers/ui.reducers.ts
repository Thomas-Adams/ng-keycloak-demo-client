import {createReducer, on} from '@ngrx/store';
import * as UIActions from '../actions/ui.actions'

export interface UIState {
    sidebarOpen: boolean;
}


export const initialUiState: UIState = {
    sidebarOpen: false
};


export const uiReducer = createReducer(
    initialUiState,
    on(UIActions.toggleSidebar, (state, action: { open: boolean }) => (
        {
            ...state,
            sidebarOpen: action.open
        }
    ))
);



