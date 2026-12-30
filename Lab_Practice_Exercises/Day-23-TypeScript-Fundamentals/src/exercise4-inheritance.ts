// Exercise 4: Inheritance in TypeScript

export class Person {
  protected name: string;
  protected email: string;

  constructor(name: string, email: string) {
    this.name = name;
    this.email = email;
  }

  public introduce(): string {
    return `Name: ${this.name} (${this.email})`;
  }
}

export class GraduateStudent extends Person {
  public studentId: number;
  public department: string;
  public thesisTopic: string;

  constructor(
    studentId: number,
    name: string,
    email: string,
    department: string,
    thesisTopic: string
  ) {
    super(name, email);
    this.studentId = studentId;
    this.department = department;
    this.thesisTopic = thesisTopic;
  }

  public override introduce(): string {
    return `[Grad Student #${this.studentId}] ${super.introduce()} | Dept: ${this.department} | Thesis: "${this.thesisTopic}"`;
  }
}

export function runExercise4(): void {
  console.log("=== Exercise 4: Inheritance ===");
  const grad = new GraduateStudent(
    201,
    "Priya Nair",
    "priya.nair@example.com",
    "CSE",
    "Distributed Microservices Fault Tolerance"
  );
  console.log(grad.introduce());
  console.log();
}

if (require.main === module) {
  runExercise4();
}
