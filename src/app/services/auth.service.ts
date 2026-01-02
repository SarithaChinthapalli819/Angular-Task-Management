import { HttpClient, HttpErrorResponse } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { BehaviorSubject, catchError, tap, throwError } from "rxjs";
import { User } from "../models/User.model";
import { Router } from "@angular/router";

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    constructor(private http: HttpClient, private router: Router) {

    }
    user = new BehaviorSubject(null);
    timeInterval: any;
    signup(email: string, password: string) {
        var data = { email: email, password: password, returnSecureToken: true }
        return this.http.post(`https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=AIzaSyAiUjeOUQUU-JPY2ApDUaFYJdPHX-lZd7g`, data).pipe(
            catchError(error => this.handleErrorResponse(error
            )), tap((response: any) => {
                this.createUser(response);
            })
        )
    }

    signin(email: string, password: string) {
        var data = { email: email, password: password, returnSecureToken: true }
        return this.http.post(`https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=AIzaSyAiUjeOUQUU-JPY2ApDUaFYJdPHX-lZd7g`, data).pipe(
            catchError(error => this.handleErrorResponse(error
            )), tap((response: any) => {
                this.createUser(response)
            })
        )
    }

    private handleErrorResponse(error) {
        let ErrorMessage = '';
        const firebaseError = error?.error?.error?.message;
        if (firebaseError) {
            switch (firebaseError) {
                case 'EMAIL_EXISTS':
                    ErrorMessage = 'email allready exists';
                    break;
                case 'TOO_MANY_ATTEMPTS_TRY_LATER':
                    ErrorMessage = 'too many attempts trye later';
                    break;
                case 'EMAIL_NOT_FOUND':
                    ErrorMessage = 'email not found';
                    break;
                case 'INVALID_PASSWORD':
                    ErrorMessage = 'password is invalid';
                    break;
                case 'USER_DISABLED':
                    ErrorMessage = 'user was disabled';
                    break;
                case 'WEAK_PASSWORD : Password should be at least 6 characters':
                    ErrorMessage = 'Password should be at least 6 characters';
                    break;
                case 'INVALID_LOGIN_CREDENTIALS':
                    ErrorMessage = 'passowrd or email is incorrect';
                    break;
            }
            return throwError(ErrorMessage);
        }
        return throwError(ErrorMessage);
    }

    private createUser(response) {
        var user = new User();
        user.email = response.email;
        user.idToken = response.idToken;
        user.localId = response.localId;
        user.refreshToken = response.refreshToken;
        var expiresIn = new Date().getTime() + response.expiresIn * 1000;
        user.expiresIn = new Date(expiresIn);
        this.user.next(user);
        localStorage.setItem('user', JSON.stringify(user));
        this.autoLogout(response.expiresIn * 1000);
    }

    logout() {
        this.user.next(null);
        this.router.navigate(['/login']);
        localStorage.removeItem('user');
        if (this.timeInterval) {
            clearTimeout(this.timeInterval);
        }
        this.timeInterval = null;
    }

    autoLogin() {
        var user = JSON.parse(localStorage.getItem('user'));
        console.log(user);
        if (user) {
            var expireTime = new Date(user.expiresIn).getTime() - new Date().getTime();
            this.autoLogout(expireTime);
            this.user.next(user);
        } 
    }

    autoLogout(expiretime) {
        this.timeInterval = setTimeout(() => {
            this.logout();
        }, expiretime);
    }
}