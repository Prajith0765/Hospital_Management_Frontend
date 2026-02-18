import { Component } from '@angular/core';
import { NavBarComponent } from "./nav-bar/nav-bar";
import { FooterComponent } from "./footer/footer";
import { RouterModule } from "@angular/router";
import { SidebarComponent } from "./sidebar-component/sidebar-component";

@Component({
  selector: 'app-layout-component',
  imports: [NavBarComponent, FooterComponent, RouterModule],
  templateUrl: './layout-component.html',
  styleUrl: './layout-component.scss',
})
export class LayoutComponent {

}
