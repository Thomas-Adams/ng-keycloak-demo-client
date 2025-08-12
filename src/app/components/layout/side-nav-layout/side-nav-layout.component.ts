import {Component, inject, Signal} from '@angular/core';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { AsyncPipe } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { Observable } from 'rxjs';
import { map, shareReplay } from 'rxjs/operators';
import {Store} from '@ngrx/store';
import {AppState} from '../../../store/app-state';
import {toSignal} from '@angular/core/rxjs-interop';
import {selectSidebarOpen} from '../../../store/selectors/ui.selectors';
import * as UIActions from '../../../store/actions/ui.actions';
import * as AuthActions from '../../../store/actions/auth.actions';
import {selectIsLoggedIn} from '../../../store/selectors/auth.selectors';
import {RouterLink, RouterOutlet} from '@angular/router';
@Component({
  selector: 'app-side-nav-layout',
  templateUrl: './side-nav-layout.component.html',
  styleUrl: './side-nav-layout.component.scss',
    imports: [
        MatToolbarModule,
        MatButtonModule,
        MatSidenavModule,
        MatListModule,
        MatIconModule,
        AsyncPipe,
        RouterOutlet,
        RouterLink,
    ]
})
export class SideNavLayoutComponent {
  private breakpointObserver = inject(BreakpointObserver);


  readonly sidebarOpen: Signal<boolean | undefined>;

  readonly loggedIn : Signal<boolean | undefined>;

  isHandset$: Observable<boolean> = this.breakpointObserver.observe(Breakpoints.Handset)
    .pipe(
      map(result => result.matches),
      shareReplay()
    );

  constructor(private store: Store<AppState>) {
      this.sidebarOpen = toSignal(this.store.select(selectSidebarOpen));
      this.loggedIn = toSignal(this.store.select(selectIsLoggedIn));
  }

  toggleSidebar() {
    this.store.dispatch(UIActions.toggleSidebar({open: !this.sidebarOpen()}));
  }

    doLogout() {
      this.store.dispatch(AuthActions.logout());
    }
}
