import { Component } from '@angular/core';
import { Auth } from '../../Services/Login/auth';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-login-component',
  imports: [FormsModule],
  templateUrl: './login-component.html',
  styleUrl: './login-component.scss',
})
export class LoginComponent {

  username : string = '';
  password : string = '';
  errorMessage: string = '';

  constructor(
    private authService : Auth,
    private route : Router
  )
  {}
   login() {

    this.authService.login(this.username, this.password)
      .subscribe({
        next: (response) => {

          if (response.success) {
            // ✅ SAVE TOKEN
          this.authService.saveToken(response.token);

            this.route.navigate(['/home']);
          } else {
            this.errorMessage = response.message;
          }

        },
        error: () => {
          this.errorMessage = "Invalid Credentials";
        }
      });
  }
}
