import { Injectable } from '@angular/core';
import { AppointmentServices } from '../Appointment/appointment';
import { environment } from '../../../../Environments/environment';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Patient {

  private apiUrl = environment.apiUrl + '/Patient'; // Your API URL
  constructor(private http: HttpClient) {}


  getAllPatients(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
}
