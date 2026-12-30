import { Component } from '@angular/core';

@Component({
  selector: 'app-student-profile',
  standalone: true,
  templateUrl: './student-profile.component.html',
  styleUrl: './student-profile.component.css'
})
export class StudentProfileComponent {
  profile = {
    rollNo: '23CSE101',
    fullName: 'Aarav Sharma',
    department: 'Computer Science & Engineering',
    semester: 'Semester 8',
    cgpa: 9.15,
    bio: 'Full-stack Java & Angular developer interested in microservices and cloud systems.'
  };
}
