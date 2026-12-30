import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  title = 'Student Management Portal';
  subtitle = 'Day 24 – Angular Overview & Angular CLI';
}
