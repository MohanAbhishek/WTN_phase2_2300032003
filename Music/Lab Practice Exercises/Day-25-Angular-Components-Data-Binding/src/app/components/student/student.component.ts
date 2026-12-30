import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-student',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './student.component.html',
  styleUrl: './student.component.css'
})
export class StudentComponent {
  studentId = 101;
  studentName = 'Aarav Sharma';
  department = 'CSE';
  email = 'aarav.sharma@example.com';
  marks = 91;
  isDisabled = false;
  clickCount = 0;
  statusMessage = '';

  onSaveClick(): void {
    this.clickCount++;
    this.statusMessage = `Saved #${this.clickCount}: ${this.studentName} (${this.department}) - Marks: ${this.marks}`;
  }

  toggleDisabled(): void {
    this.isDisabled = !this.isDisabled;
  }
}
