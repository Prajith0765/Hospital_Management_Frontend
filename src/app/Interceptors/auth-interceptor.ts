import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpErrorResponse } from '@angular/common/http';

import { Auth } from '../Services/Login/auth';
import { catchError, throwError } from 'rxjs';
import { Router } from '@angular/router';
 
@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  constructor(private auth: Auth, private router : Router) {}
 
  intercept(req: HttpRequest<any>, next: HttpHandler) {
    console.log("Interceptor Called");
  const token = this.auth.getToken();

  let authReq = req;

  if (token) {
    authReq = req.clone({
      setHeaders: { Authorization: `Bearer ${token}` }
    });
  }

  return next.handle(authReq).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401) {
        this.auth.logout();
        this.router.navigate(['/login']);
      }
      return throwError(() => error);
    })
  );
}

}