import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { Auth } from '../../../Services/Login/auth';

@Component({
  selector: 'app-navbar',
  imports: [RouterModule],
  templateUrl: './nav-bar.html',
  styleUrl: './nav-bar.scss',
})
export class NavBarComponent {
  constructor(private authService: Auth, private router: Router){};

  logout() {
    this.authService.logout();     // remove token
    this.router.navigate(['/login']);  // navigate to login
  }
  
}
