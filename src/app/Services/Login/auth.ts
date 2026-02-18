import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../Environments/environment';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  
  private apiUrl = environment.apiUrl + '/Authentication'; 

  constructor(private http: HttpClient) {}

  login(username: string, password: string): Observable<any> {
    return this.http.post(this.apiUrl, {
      username: username,
      password: password
    });
  }

  saveToken(token: string) {
    localStorage.setItem('token', token);
  }
 
  getToken(): string | null {
    return localStorage.getItem('token');
  }
 
  logout() {
    localStorage.removeItem('token');
  }
 
  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  


  // private HardcodedUsername = 'admin';
  // private HardcodedPassword = '123';

  // login(username: string, password: string): boolean {
    
  //   if(
  //     username === this.HardcodedUsername &&
  //     password === this.HardcodedPassword
  //   ){
  //     return true;
  //   }
  //   return false;
  // }

}
