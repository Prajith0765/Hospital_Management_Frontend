import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { TableComponent } from '../table-component/table-component';
import { Patient } from '../../Services/Patient/patient';
import { RouterModule } from '@angular/router';
import { NgZone } from '@angular/core';
@Component({
  selector: 'app-patient-data',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    TableComponent
  ],
  templateUrl: './patient-data-component.html',
  styleUrls: ['./patient-data-component.scss']
})
export class PatientDataComponent{
//   appointments : any[] = [];
//   constructor(
//     private PatientService: Patient,
//     private zone: NgZone
//   ) {}
//   ngOnInit(): void {
//   this.PatientService.getAllPatients()
//     .subscribe({
//       next: (data) => {
//         console.log("API DATA:", data);
//         this.zone.run(() => {
//             this.appointments = [...data];
//           });
        
//       },
//       error: (err) => {
//         console.error(err);
//       }
//     });
// }
}
