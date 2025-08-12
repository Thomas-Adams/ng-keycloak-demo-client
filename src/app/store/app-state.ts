import { AuthState } from './reducers/auth.reducers';
import {UIState} from './reducers/ui.reducers';
import {RouterState} from '@angular/router';


export interface AppState {
  auth: AuthState;
  ui: UIState;
  router: RouterState
}
