import { Component, Input } from '@angular/core';
import { RouterOutlet, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { SidebarComponent } from '../sidebar/sidebar';
import { FooterComponent } from '../footer/footer';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    SidebarComponent,
    FooterComponent
  ],
  templateUrl: './layout.html',
  styleUrl: './layout.scss'
})
export class LayoutComponent {
  @Input() user: any;
  constructor(private router: Router) {}

  shouldShowLayout(): boolean {
    const hiddenRoutes = ['/', '/login', '/register'];
    return !hiddenRoutes.includes(this.router.url);
  }
}
