import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../Environments/environment';

@Injectable({
  providedIn: 'root',
})
export class AppointmentServices {

  private apiUrl = environment.apiUrl + '/Patient'; // Your API URL

  constructor(private http: HttpClient){}

  AddPatient(data: any): Observable<any>{
    return this.http.post(this.apiUrl, data);
  }
}
