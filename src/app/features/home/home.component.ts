import { Component } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  imports: [ButtonModule, CardModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  readonly highlights = [
    'Services and dependency injection',
    'HttpClient CRUD against JSON Server',
    'Lazy-loaded student feature routes',
    'PrimeNG table, cards, inputs and buttons',
  ];
}
