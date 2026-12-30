import { Component } from '@angular/core';

interface StudentRecord {
  studentId: number;
  studentName: string;
  department: string;
  email: string;
  marks: number;
}

@Component({
  selector: 'app-student',
  standalone: true,
  templateUrl: './student.component.html',
  styleUrl: './student.component.css'
})
export class StudentComponent {
  students: StudentRecord[] = [
    { studentId: 101, studentName: 'Aarav Sharma', department: 'CSE', email: 'aarav@example.com', marks: 91 },
    { studentId: 102, studentName: 'Priya Nair', department: 'ECE', email: 'priya@example.com', marks: 88 },
    { studentId: 103, studentName: 'Rohan Verma', department: 'IT', email: 'rohan@example.com', marks: 82 }
  ];
}
