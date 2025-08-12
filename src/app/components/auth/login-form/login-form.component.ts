import {Component, Signal} from '@angular/core';
import {MatButton} from '@angular/material/button';
import {MatFormField, MatInput} from '@angular/material/input';
import {NgIf} from '@angular/common';
import {Store} from '@ngrx/store';
import * as AuthActions from '../../../store/actions/auth.actions';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {
    selectIsLoading,
    selectIsLoggedIn,
    selectLoginError, selectToken,
    selectUsername
} from '../../../store/selectors/auth.selectors';
import {toSignal} from '@angular/core/rxjs-interop';
import {AppState} from '../../../store/app-state';

@Component({
    selector: 'app-login-form',
    imports: [
        MatFormField,
        MatButton,
        MatInput,
        MatFormField,
        NgIf,
        ReactiveFormsModule
    ],
    templateUrl: './login-form.component.html',
    styleUrl: './login-form.component.scss'
})
export class LoginFormComponent {

    readonly loginError: Signal<any>;

    readonly username: Signal<string | undefined>;

    readonly token: Signal<string | undefined>;

    readonly isLoggedIn: Signal<boolean | undefined>;

    readonly isLoading: Signal<boolean | undefined>;

    loginForm: FormGroup;

    constructor(private store: Store<AppState>, private fb: FormBuilder) {

        this.loginError = toSignal(this.store.select(selectLoginError));
        this.isLoggedIn = toSignal(this.store.select(selectIsLoggedIn));
        this.username = toSignal(this.store.select(selectUsername));
        this.isLoading = toSignal(this.store.select(selectIsLoading));
        this.token = toSignal(this.store.select(selectToken));

        this.loginForm = this.fb.group({
            username: ['', Validators.required],
            password: ['', Validators.required]
        });

    }

    login() {
        const { username, password } = this.loginForm.value;
        this.store.dispatch(AuthActions.login({ username, password }));
    }
}
