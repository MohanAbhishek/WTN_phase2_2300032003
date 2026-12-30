import { Component } from '@angular/core';
import { StudentComponent } from './components/student/student.component';
import { StudentProfileComponent } from './components/student-profile/student-profile.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [StudentComponent, StudentProfileComponent],
  template: `
    <header class="topbar">
      <h1>Student Management Portal</h1>
      <p>Day 25 – Angular Components and Data Binding</p>
    </header>
    <main class="container">
      <app-student />
      <app-student-profile />
    </main>
  `,
  styles: [`
    .topbar { background: linear-gradient(135deg, #1e3a8a, #2563eb); color: #fff; padding: 20px 24px; text-align: center; }
    .container { max-width: 1000px; margin: 28px auto; padding: 0 20px 40px; display: flex; flex-direction: column; gap: 22px; }
  `]
})
export class AppComponent {}
