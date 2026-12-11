const fs = require("node:fs/promises");
const path = require("node:path");

const inputPath = path.join(__dirname, "students.json");
const outputPath = path.join(__dirname, "grades.json");

function getGrade(average) {
  if (average >= 95) return "A+";
  if (average >= 90) return "A";
  if (average >= 80) return "B";
  if (average >= 70) return "C";
  if (average >= 60) return "D";
  return "F";
}

function validateStudents(students) {
  if (!Array.isArray(students) || students.length !== 5) {
    throw new Error("students.json must contain exactly five students.");
  }

  students.forEach((student, index) => {
    if (!student || typeof student.name !== "string" || !student.name.trim()) {
      throw new Error(`Student ${index + 1} must have a non-empty name.`);
    }

    if (
      !Array.isArray(student.scores)
      || student.scores.length !== 3
      || student.scores.some((score) => !Number.isFinite(score) || score < 0 || score > 100)
    ) {
      throw new Error(`Student ${index + 1} must have three scores from 0 to 100.`);
    }
  });
}

async function main() {
  const contents = await fs.readFile(inputPath, "utf8");
  const students = JSON.parse(contents);
  validateStudents(students);

  const results = students.map(({ name, scores }) => {
    const average = Number((scores.reduce((total, score) => total + score, 0) / scores.length).toFixed(2));
    return { name, scores, average, grade: getGrade(average) };
  });

  await fs.writeFile(outputPath, `${JSON.stringify(results, null, 2)}\n`, "utf8");
  console.table(results.map(({ name, average, grade }) => ({
    Name: name,
    Average: average.toFixed(2),
    Grade: grade
  })));
  console.log(`Results written to ${outputPath}`);
}

main().catch((error) => {
  console.error(`Grade calculation failed: ${error.message}`);
  process.exitCode = 1;
});
