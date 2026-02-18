import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Patient } from '../../Services/Patient/patient';
import { GridModule } from '@progress/kendo-angular-grid';


@Component({
  selector: 'app-table-component',
  standalone: true,
  imports: [CommonModule, GridModule],
  templateUrl: './table-component.html',
  styleUrls: ['./table-component.scss'],
})
export class TableComponent implements OnInit {
  appointments: any[] = [];

  

  constructor(private patientService: Patient) {}

  ngOnInit(): void {
    this.patientService.getAllPatients().subscribe({
      next: (data) => {
        console.log("API DATA (Table):", data);
        this.appointments = data;
      },
      error: (err) => {
        console.error(err);
      }
    });
  }
}
