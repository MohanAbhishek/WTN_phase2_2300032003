import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  welcomeHeading = 'Welcome to the Angular Student Management Application';
  highlights = [
    'Scaffolded with Angular CLI (ng new student-angular-app)',
    'Modular standalone components: Header, Footer, Home, and Student',
    'Strict TypeScript configuration and clean project structure'
  ];
}
