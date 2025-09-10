// Student Grade Generator
// Takes student marks and outputs the grade

function generateGrade(marks) {
  if (marks > 100 || marks < 0) {
    return "Invalid marks";
  } else if (marks > 79) {
    return "A";
  } else if (marks >= 60) {
    return "B";
  } else if (marks >= 50) {
    return "C";
  } else if (marks >= 40) {
    return "D";
  } else {
    return "E";
  }

}

// Example runs
console.log("Marks: 85 → Grade:", generateGrade(85));
console.log("Marks: 72 → Grade:", generateGrade(72));
console.log("Marks: 55 → Grade:", generateGrade(55));
console.log("Marks: 43 → Grade:", generateGrade(43));
console.log("Marks: 20 → Grade:", generateGrade(20));
console.log("Marks: 120 → Grade:", generateGrade(120));
