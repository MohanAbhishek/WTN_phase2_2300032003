// Exercise 6: Create an Array of Student Objects and Display Details
import { Student } from "./exercise3-student-class";

export function runExercise6(): void {
  console.log("=== Exercise 6: Array of Student Objects ===");

  const students: Student[] = [
    new Student(101, "Aarav Sharma", "CSE", "aarav.sharma@example.com", 92),
    new Student(102, "Priya Nair", "ECE", "priya.nair@example.com", 88),
    new Student(103, "Rohan Verma", "IT", "rohan.verma@example.com", 79),
    new Student(104, "Sneha Reddy", "CSE", "sneha.reddy@example.com", 95),
    new Student(105, "Vikram Das", "MECH", "vikram.das@example.com", 36)
  ];

  console.log(`Total Students: ${students.length}`);
  students.forEach((student) => student.displayDetails());

  const cseStudents = students.filter((s) => s.department === "CSE");
  console.log(`\nCSE Department Count: ${cseStudents.length}`);
  console.log();
}

if (require.main === module) {
  runExercise6();
}
