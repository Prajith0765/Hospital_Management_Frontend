import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AppointmentServices } from '../../Services/Appointment/appointment';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
@Component({
  selector: 'app-register-form',
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './register-form.html',
  styleUrl: './register-form.scss',
})
export class RegisterForm {
 
  registerForm!: FormGroup;

   constructor(
    private fb: FormBuilder,
    private appointmentService: AppointmentServices,
    private router : Router
  ) {

    this.registerForm = this.fb.group({
      fullName: ['', Validators.required],
      gender: ['', Validators.required],
      age: ['', Validators.required],
      phone: ['', Validators.required],
      email: [''],
      department: ['', Validators.required],
      appointmentDate: ['', Validators.required],
      symptoms: ['']
    });
  }


  onSubmit() {

  if (this.registerForm.invalid) {
    this.registerForm.markAllAsTouched();
    return;
  }

  this.appointmentService.AddPatient(this.registerForm.value)
  .subscribe({
    next: () => {
      alert("Patient Form Successfully!");
      this.registerForm.reset();
      this.router.navigate(['/home']);
    },
    error: (err) => {
      console.error(err);
    }
  });
}

}
