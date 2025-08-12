import {Routes} from '@angular/router';
import {SideNavLayoutComponent} from './components/layout/side-nav-layout/side-nav-layout.component';
import {LoginDialogComponent} from './components/auth/login-dialog/login-dialog.component';
import {AppComponent} from './app.component';
import {HomePageComponent} from './components/pages/home-page/home-page.component';

export const routes: Routes = [
    {
        path: '',
        component: SideNavLayoutComponent,
        children: [
            {
                path: '',
                component: HomePageComponent // <-- optional main view
            },
            {
                path: 'login',
                outlet: 'loginDialog', // auxiliary route
                component: LoginDialogComponent,
            }
        ]
    }
];
