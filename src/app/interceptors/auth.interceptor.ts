import {Injectable} from '@angular/core';
import {HttpEvent, HttpHandler, HttpInterceptor, HttpRequest} from '@angular/common/http';
import {Store} from '@ngrx/store';
import {Observable, switchMap, take} from 'rxjs';
import {selectToken} from '../store/selectors/auth.selectors';
import {AppState} from '../store/app-state';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
    constructor(private store: Store<AppState>) {
    }

    intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
        return this.store.select(selectToken).pipe(
            take(1),
            switchMap(token => {
                if (!token) return next.handle(req);
                const cloned = req.clone({
                    setHeaders: {
                        Authorization: `Bearer ${token}`
                    }
                });
                return next.handle(cloned);
            })
        );
    }
}
