let students = [
  {
    name: "Pravallika",
    marks: [90, 85, 88],
    attendance: 92
  },
  {
    name: "Mounika",
    marks: [78, 80, 76],
    attendance: 85
  },
  {
    name: "Bhavani",
    marks: [45, 50, 48],
    attendance: 70
  }
];

for (let i = 0; i < students.length; i++) {
  let student = students[i];

  let total = 0;

  for (let j = 0; j < student.marks.length; j++) {
    total = total + student.marks[j];
  }

  let average = total / student.marks.length;
  let grade;
  let isPassed;

  if (average >= 90) {
    grade = "A";
    isPassed = true;
  } else if (average >= 75) {
    grade = "B";
    isPassed = true;
  } else if (average >= 50) {
    grade = "C";
    isPassed = true;
  } else {
    grade = "Fail";
    isPassed = false;
  }

  console.log("Student Result");
  console.log("Name: " + student.name);
  console.log("Marks: " + student.marks);
  console.log("Total Marks: " + total);
  console.log("Average: " + average.toFixed(2));
  console.log("Attendance: " + student.attendance + "%");
  console.log("Grade: " + grade);
  console.log("Pass Status: " + isPassed);
  console.log("-------------------------");
}