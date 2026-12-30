// Exercise 2: Variables, Data Types, Arrays, Functions, Loops, and Conditions

// 1. Variables & Data Types
const collegeName: string = "KL University";
let totalStudents: number = 5;
let isRegistrationOpen: boolean = true;
let semester: number | string = "Semester 8"; // Union type

// 2. Arrays
const departments: string[] = ["CSE", "ECE", "IT", "AI & DS"];
const sampleMarks: number[] = [92, 85, 74, 38, 96];

// 3. Functions
function calculateGrade(marks: number): string {
  // 4. Conditions (if / else if / else)
  if (marks >= 90) {
    return "A+";
  } else if (marks >= 80) {
    return "A";
  } else if (marks >= 70) {
    return "B";
  } else if (marks >= 40) {
    return "C";
  } else {
    return "F (Fail)";
  }
}

function calculateAverage(scores: number[]): number {
  let sum: number = 0;
  // 5. Loops (for loop)
  for (let i = 0; i < scores.length; i++) {
    sum += scores[i];
  }
  return scores.length > 0 ? sum / scores.length : 0;
}

export function runExercise2(): void {
  console.log("=== Exercise 2: TypeScript Basics ===");
  console.log(`College: ${collegeName} | Total Students: ${totalStudents} | Registration Open: ${isRegistrationOpen} | Term: ${semester}`);
  console.log("Departments:", departments.join(", "));

  console.log("\nMarks Evaluation (for...of loop + conditions):");
  let index = 1;
  for (const score of sampleMarks) {
    const status = score >= 40 ? "PASS" : "FAIL";
    console.log(`  Student ${index}: Marks = ${score} -> Grade = ${calculateGrade(score)} (${status})`);
    index++;
  }

  console.log(`Average Marks: ${calculateAverage(sampleMarks).toFixed(2)}%\n`);
}

if (require.main === module) {
  runExercise2();
}
