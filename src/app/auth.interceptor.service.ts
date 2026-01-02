import { HttpEvent, HttpHandler, HttpInterceptor, HttpParams, HttpRequest } from "@angular/common/http";
import { AuthService } from "./services/auth.service";
import { exhaustMap, Observable, take } from "rxjs";
import { Injectable } from "@angular/core";

@Injectable()
export class AuthInterceptor implements HttpInterceptor{
    constructor(private authService : AuthService){

    }
    intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
       return this.authService.user.pipe(take(1),exhaustMap((user:any)=>{
        if(!user){
            return next.handle(req);
        }
        var modifiedReq = req.clone({
            params : new HttpParams().set('auth',user.idToken)
        })
        return next.handle(modifiedReq);
        })); 
    }
}