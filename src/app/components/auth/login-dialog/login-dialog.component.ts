import {Component, OnInit} from '@angular/core';
import {MatCard} from '@angular/material/card';
import {Router} from '@angular/router';
import {MatButtonModule, MatIconAnchor} from '@angular/material/button';
import {LoginFormComponent} from '../login-form/login-form.component';
import {MatIconModule} from '@angular/material/icon';

@Component({
    selector: 'app-login-dialog',
    imports: [
        MatCard,
        MatButtonModule,
        LoginFormComponent,
        MatIconModule,
        MatIconAnchor
    ],
    templateUrl: './login-dialog.component.html',
    styleUrl: './login-dialog.component.scss'
})
export class LoginDialogComponent implements OnInit {
    constructor(private router: Router) {
    }

    close() {
        this.router.navigate([{outlets: {loginDialog: null}}]);
    }

    ngOnInit() {
        console.log("Login dialog shown");
    }
}
