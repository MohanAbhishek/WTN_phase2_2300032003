// Exercise 3: Student Class with Properties, Constructor, and Methods

export class Student {
  public studentId: number;
  public studentName: string;
  public department: string;
  public email: string;
  public marks: number;

  constructor(
    studentId: number,
    studentName: string,
    department: string,
    email: string,
    marks: number
  ) {
    this.studentId = studentId;
    this.studentName = studentName;
    this.department = department;
    this.email = email;
    this.marks = marks;
  }

  public getGrade(): string {
    if (this.marks >= 90) return "A+";
    if (this.marks >= 80) return "A";
    if (this.marks >= 70) return "B";
    if (this.marks >= 40) return "C";
    return "F";
  }

  public isPassed(): boolean {
    return this.marks >= 40;
  }

  public displayDetails(): void {
    console.log(
      `[ID: ${this.studentId}] ${this.studentName} | Dept: ${this.department} | Email: ${this.email} | Marks: ${this.marks} | Grade: ${this.getGrade()} | Status: ${this.isPassed() ? "PASS" : "FAIL"}`
    );
  }
}

export function runExercise3(): void {
  console.log("=== Exercise 3: Student Class ===");
  const student1 = new Student(101, "Aarav Sharma", "CSE", "aarav.sharma@example.com", 91.5);
  student1.displayDetails();
  console.log();
}

if (require.main === module) {
  runExercise3();
}
