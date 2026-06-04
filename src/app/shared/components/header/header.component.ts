import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent {
  readonly links = [
    { label: 'Home', path: '/', exact: true },
    { label: 'Students', path: '/students', exact: false },
    { label: 'About', path: '/about', exact: true },
    { label: 'Contact', path: '/contact', exact: true },
  ];
}
