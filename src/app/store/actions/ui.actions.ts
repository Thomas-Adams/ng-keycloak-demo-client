import {createAction, props} from '@ngrx/store';


export const toggleSidebar = createAction(
    '[UI] Toggle sidebar',
    props<{open: boolean}>()
);

