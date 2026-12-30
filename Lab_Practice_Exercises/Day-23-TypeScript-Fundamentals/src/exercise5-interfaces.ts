// Exercise 5: Interfaces in TypeScript

export interface IStudentProfile {
  studentId: number;
  studentName: string;
  department: string;
  email: string;
  marks: number;
  getResultSummary(): string;
}

export class EnrolledStudent implements IStudentProfile {
  constructor(
    public studentId: number,
    public studentName: string,
    public department: string,
    public email: string,
    public marks: number
  ) {}

  public getResultSummary(): string {
    const status = this.marks >= 40 ? "PASS" : "FAIL";
    return `#${this.studentId} ${this.studentName} (${this.department}) -> ${this.marks}/100 [${status}]`;
  }
}

export function printProfile(profile: IStudentProfile): void {
  console.log("Interface Summary:", profile.getResultSummary());
}

export function runExercise5(): void {
  console.log("=== Exercise 5: Interfaces ===");
  const enrolled: IStudentProfile = new EnrolledStudent(
    301,
    "Rohan Verma",
    "IT",
    "rohan.verma@example.com",
    84
  );
  printProfile(enrolled);
  console.log();
}

if (require.main === module) {
  runExercise5();
}
